import { request, type FullConfig } from "@playwright/test"
import { mkdirSync, writeFileSync } from "node:fs"
import { ADMIN_STATE_FILE } from "./helpers/api"

/**
 * Preparação global: autentica a conta de administrador inicial pela API
 * (um único login por execução) e guarda o token de acesso, que vale 15
 * minutos, para as suítes criarem suas contas e dados de teste.
 */
export default async function globalSetup(config: FullConfig) {
  const baseURL = config.projects[0].use.baseURL as string
  const email = process.env.E2E_ADMIN_EMAIL
  const password = process.env.E2E_ADMIN_PASSWORD
  if (!email || !password) {
    throw new Error(
      "Defina E2E_ADMIN_EMAIL e E2E_ADMIN_PASSWORD com a conta de administrador inicial " +
        "(os mesmos valores de INITIAL_ADMIN_EMAIL e INITIAL_ADMIN_PASSWORD do .env).",
    )
  }

  const api = await request.newContext({ baseURL })
  const health = await api.get("/api/actuator/health")
  if (!health.ok()) {
    throw new Error(`A aplicação não respondeu em ${baseURL}. Inicie-a com "docker compose up" antes dos testes.`)
  }

  const login = await api.post("/api/auth/login", { data: { email, password } })
  if (!login.ok()) {
    throw new Error(`Falha no login do administrador (${login.status()}): ${await login.text()}`)
  }
  const { accessToken } = (await login.json()) as { accessToken?: string }
  if (!accessToken) throw new Error("O administrador de teste não pode ter verificação em duas etapas ativa.")

  mkdirSync(".auth", { recursive: true })
  writeFileSync(ADMIN_STATE_FILE, JSON.stringify({ accessToken }))
  await api.dispose()
}
