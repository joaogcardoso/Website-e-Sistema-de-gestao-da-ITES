import { request, type APIRequestContext } from "@playwright/test"
import { readFileSync } from "node:fs"

/**
 * Funções de preparação de massa de teste pela API da aplicação.
 * Usam a conta de administrador autenticada no global-setup.ts.
 * Nenhuma delas é o objeto do teste: elas apenas criam o estado inicial
 * (contas, papéis e demandas) exigido pelas pré-condições dos casos.
 */

export const ADMIN_STATE_FILE = ".auth/admin.json"

/** Senha das contas de teste: atende à política (8+ caracteres, sem nome/e-mail). */
export const TEST_PASSWORD = "Qx9!vRt2#mLp"

export type TestUser = { id: string; email: string; password: string; firstName: string; lastName: string }
export type Demand = { id: string; code: string; status: string; description: string }

const baseURL = () => process.env.E2E_BASE_URL ?? "http://localhost:3000"

function adminToken(): string {
  return (JSON.parse(readFileSync(ADMIN_STATE_FILE, "utf8")) as { accessToken: string }).accessToken
}

async function api(token?: string): Promise<APIRequestContext> {
  return request.newContext({
    baseURL: baseURL(),
    extraHTTPHeaders: token ? { Authorization: `Bearer ${token}` } : {},
  })
}

async function expectOk(response: Awaited<ReturnType<APIRequestContext["get"]>>, action: string) {
  if (!response.ok()) throw new Error(`${action} falhou (${response.status()}): ${await response.text()}`)
  return response
}

/** Sufixo único para que cada execução use dados isolados. */
export function uniqueSuffix(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

/** Cria uma conta de solicitante (papel REQUESTER) pela administração. */
export async function createUser(label: string): Promise<TestUser> {
  const suffix = uniqueSuffix()
  const user = {
    firstName: "Teste",
    lastName: label,
    email: `e2e.${label.toLowerCase()}.${suffix}@example.com`,
    password: TEST_PASSWORD,
  }
  const ctx = await api(adminToken())
  const response = await expectOk(await ctx.post("/api/ites/users", { data: user }), "Criar usuário de teste")
  const created = (await response.json()) as { id: string }
  await ctx.dispose()
  return { ...user, id: created.id }
}

/** Concede um papel (ADMINISTRATOR, DEMAND_MANAGER...) a um usuário. */
export async function grantRole(userId: string, roleCode: string): Promise<void> {
  const ctx = await api(adminToken())
  const roles = (await (await expectOk(await ctx.get("/api/ites/roles"), "Listar papéis")).json()) as {
    id: string
    code: string
  }[]
  const role = roles.find((item) => item.code === roleCode)
  if (!role) throw new Error(`Papel ${roleCode} não encontrado`)
  await expectOk(await ctx.post(`/api/ites/roles/users/${userId}/${role.id}`), `Conceder ${roleCode}`)
  await ctx.dispose()
}

/** Autentica um usuário pela API (conta como 1 login no limite do servidor). */
export async function apiToken(user: TestUser): Promise<string> {
  const ctx = await api()
  const response = await expectOk(
    await ctx.post("/api/auth/login", { data: { email: user.email, password: user.password } }),
    "Login de preparação",
  )
  const { accessToken } = (await response.json()) as { accessToken: string }
  await ctx.dispose()
  return accessToken
}

/** Registra uma demanda em nome de um solicitante (pré-condição de outros casos). */
export async function createDemand(token: string, description: string): Promise<Demand> {
  const ctx = await api(token)
  const response = await expectOk(
    await ctx.post("/api/ites/demands", {
      data: { capacity: "GROUP", service: "Formação", urgency: "MEDIUM", description, organizationId: null },
    }),
    "Registrar demanda de preparação",
  )
  const demand = (await response.json()) as Demand
  await ctx.dispose()
  return demand
}

/** Registra uma decisão como administrador (pré-condição dos casos de acompanhamento). */
export async function decideAsAdmin(
  demandId: string,
  status: string,
  justification: string,
  completionNote: string | null = null,
): Promise<void> {
  const ctx = await api(adminToken())
  await expectOk(
    await ctx.post(`/api/ites/demands/${demandId}/decision`, { data: { status, justification, completionNote } }),
    `Decidir demanda (${status})`,
  )
  await ctx.dispose()
}

/** Situações possíveis de uma demanda. */
export const DEMAND_STATUSES = [
  "Pendente",
  "Aceita para atendimento",
  "Em atendimento",
  "Concluída",
  "Recusada",
  "Cancelada",
] as const

/**
 * Consulta, como administrador, a situação atual de uma demanda (verificação).
 * A fila é consultada com o filtro de cada situação porque a consulta sem
 * filtro devolve erro 500 (falha F02, coberta pelo CT25).
 */
export async function demandStatusAsAdmin(demandId: string): Promise<string | undefined> {
  const ctx = await api(adminToken())
  try {
    for (const status of DEMAND_STATUSES) {
      const response = await expectOk(
        await ctx.get(`/api/ites/demands/review?status=${encodeURIComponent(status)}`),
        `Consultar fila (${status})`,
      )
      const rows = (await response.json()) as { id: string; status: string }[]
      const found = rows.find((row) => row.id === demandId)
      if (found) return found.status
    }
    return undefined
  } finally {
    await ctx.dispose()
  }
}

/** Lista as demandas de um solicitante pela API (verificação de "nada foi criado"). */
export async function demandsOf(token: string): Promise<Demand[]> {
  const ctx = await api(token)
  const rows = (await (await expectOk(await ctx.get("/api/ites/demands"), "Listar demandas")).json()) as Demand[]
  await ctx.dispose()
  return rows
}
