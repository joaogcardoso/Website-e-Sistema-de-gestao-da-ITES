import { expect, test, type Page } from "@playwright/test"
import {
  apiToken,
  createDemand,
  createUser,
  decideAsAdmin,
  demandStatusAsAdmin,
  grantRole,
  type Demand,
  type TestUser,
} from "../helpers/api"
import { demandCard, loginAndOpen } from "../helpers/ui"

/**
 * ST04 — Localizar, classificar e decidir demandas (HU06 e HU07; RB04, RB05, RB08)
 * Procedimento: PT04. Casos: CT15 a CT21 e CT25.
 *
 * Técnicas: classes de equivalência sobre a situação de origem (Pendente,
 * Em atendimento), sobre a justificativa (preenchida x vazia), sobre a nota
 * de conclusão (preenchida x vazia) e sobre o perfil de acesso
 * (administrador, solicitante sem permissão, gestor de demandas).
 */

let requester: TestUser
let demands: { accept: Demand; noJustification: Demand; conclude: Demand }

test.beforeAll(async () => {
  // Pré-condição: um solicitante com três demandas. A terceira é levada
  // pela API até "Em atendimento" para permitir testar a conclusão.
  requester = await createUser("Analise")
  const token = await apiToken(requester)
  demands = {
    accept: await createDemand(token, "Apoio para participar de feiras de comercialização."),
    noJustification: await createDemand(token, "Orientação para elaborar o estatuto do grupo."),
    conclude: await createDemand(token, "Oficina de controle financeiro para a cooperativa."),
  }
  await decideAsAdmin(demands.conclude.id, "Aceita para atendimento", "Demanda alinhada às linhas da ITES.")
  await decideAsAdmin(demands.conclude.id, "Em atendimento", "Equipe definida e oficina agendada.")
})

test.describe("ST04 - Análise e decisão de demandas (analista autorizado)", () => {
  test.describe.configure({ mode: "serial" })
  let page: Page

  /** Abre o painel de análise de uma demanda e devolve o cartão dela. */
  async function analyze(code: string) {
    const card = demandCard(page, code)
    await card.getByRole("button", { name: "Analisar" }).click()
    await expect(card.getByLabel("Justificativa")).toBeVisible()
    return card
  }

  /** Nomes dos botões de decisão oferecidos para a demanda. */
  async function decisionButtons(card: ReturnType<typeof demandCard>) {
    return card.locator(".ites-toolbar button").allInnerTexts()
  }

  test.beforeAll(async ({ browser }) => {
    const analyst = await createUser("Analista")
    await grantRole(analyst.id, "ADMINISTRATOR")
    page = await browser.newPage()
    await loginAndOpen(page, analyst, "/administracao/demandas")
    await expect(page.getByRole("heading", { name: "Gestão de demandas" })).toBeVisible()
  })

  test.afterEach(async ({}, testInfo) => {
    await testInfo.attach("tela-final", { body: await page.screenshot({ fullPage: true }), contentType: "image/png" })
  })

  test.afterAll(async () => {
    await page.close()
  })

  test("CT15 - Filtro por situação lista somente demandas Pendentes", { tag: ["@HU06"] }, async () => {
    await page.getByLabel("Filtrar por situação").selectOption("Pendente")

    await expect(demandCard(page, demands.accept.code)).toBeVisible()
    // Esperado: a demanda que está "Em atendimento" não aparece no filtro.
    await expect(demandCard(page, demands.conclude.code)).toHaveCount(0)
    const situations = await page.locator("article").filter({ hasText: "Situação:" }).allInnerTexts()
    expect(situations.length).toBeGreaterThan(0)
    for (const text of situations) expect(text).toContain("Situação: Pendente")
  })

  test("CT16 - Aceitar demanda Pendente com justificativa", { tag: ["@HU07"] }, async () => {
    const card = await analyze(demands.accept.code)
    // Esperado: só as transições permitidas a partir de Pendente (RB04).
    expect(await decisionButtons(card)).toEqual(["Aceita para atendimento", "Recusada", "Cancelada"])

    await card.getByLabel("Justificativa").fill("Demanda alinhada à linha de comercialização solidária.")
    await card.getByRole("button", { name: "Aceita para atendimento", exact: true }).click()

    await expect(page.getByRole("status")).toHaveText("Decisão registrada.")
    expect(await demandStatusAsAdmin(demands.accept.id)).toBe("Aceita para atendimento")
    // A demanda sai da lista filtrada por "Pendente".
    await expect(demandCard(page, demands.accept.code)).toHaveCount(0)
  })

  test("CT17 - Decisão sem justificativa é recusada e a situação não muda", { tag: ["@HU07"] }, async () => {
    const card = await analyze(demands.noJustification.code)
    await card.getByLabel("Justificativa").fill("")
    await card.getByRole("button", { name: "Recusada", exact: true }).click()

    await expect(page.getByRole("status")).toHaveText("Decisão recusada. Confira permissão, situação e justificativa.")
    expect(await demandStatusAsAdmin(demands.noJustification.id)).toBe("Pendente")
  })

  test("CT18 - Conclusão sem nota de conclusão é recusada", { tag: ["@HU07"] }, async () => {
    await page.getByLabel("Filtrar por situação").selectOption("Em atendimento")
    const card = await analyze(demands.conclude.code)
    // Esperado: a partir de "Em atendimento" só Concluída ou Cancelada (RB04).
    expect(await decisionButtons(card)).toEqual(["Concluída", "Cancelada"])

    await card.getByLabel("Justificativa").fill("Oficina realizada com o grupo.")
    await card.getByLabel("Informação de conclusão").fill("")
    await card.getByRole("button", { name: "Concluída", exact: true }).click()

    await expect(page.getByRole("status")).toHaveText("Decisão recusada. Confira permissão, situação e justificativa.")
    expect(await demandStatusAsAdmin(demands.conclude.id)).toBe("Em atendimento")
  })

  test("CT19 - Conclusão com nota de conclusão é registrada", { tag: ["@HU07"] }, async () => {
    const card = demandCard(page, demands.conclude.code)
    await card.getByLabel("Justificativa").fill("Oficina realizada com o grupo.")
    await card.getByLabel("Informação de conclusão").fill("Oficina com 12 participantes; planilha de caixa entregue.")
    await card.getByRole("button", { name: "Concluída", exact: true }).click()

    await expect(page.getByRole("status")).toHaveText("Decisão registrada.")
    expect(await demandStatusAsAdmin(demands.conclude.id)).toBe("Concluída")
  })

  test("CT25 - Fila sem filtro (\"Todas\") lista as demandas para o analista", { tag: ["@HU06"] }, async () => {
    // Classe válida: analista autorizado consulta a fila sem escolher situação
    // (é o filtro padrão da tela).
    const queue = page.waitForResponse((response) => /\/api\/ites\/demands\/review$/.test(response.url()))
    await page.getByLabel("Filtrar por situação").selectOption("")

    // Esperado: a API responde 200 e as demandas de todas as situações aparecem.
    expect((await queue).status()).toBe(200)
    await expect(demandCard(page, demands.noJustification.code)).toBeVisible()
    await expect(demandCard(page, demands.conclude.code)).toBeVisible()
    await expect(page.getByText("Você não tem permissão para consultar demandas.")).toHaveCount(0)
  })
})

test.describe("ST04 - Controle de acesso à gestão de demandas", () => {
  test("CT20 - Solicitante sem permissão não consulta a fila de demandas", { tag: ["@HU06"] }, async ({ page }) => {
    // Classe inválida: usuário autenticado, mas só com o papel Solicitante.
    const queue = page.waitForResponse((response) => response.url().includes("/api/ites/demands/review"))
    await loginAndOpen(page, requester, "/administracao/demandas")

    // Esperado: a API recusa por falta de permissão (403) e a tela avisa.
    expect((await queue).status()).toBe(403)
    await expect(page.getByRole("status")).toHaveText("Você não tem permissão para consultar demandas.")
    await expect(page.locator("article")).toHaveCount(0)
  })

  test("CT21 - Usuário com papel Gestor de demandas consulta a fila", { tag: ["@HU06"] }, async ({ page }) => {
    // Classe válida segundo o requisito M3: o perfil Gestor de demandas
    // analisa, aceita e recusa demandas.
    const manager = await createUser("Gestor")
    await grantRole(manager.id, "DEMAND_MANAGER")
    await loginAndOpen(page, manager, "/administracao/demandas")
    await expect(page.getByRole("heading", { name: "Gestão de demandas" })).toBeVisible()

    // Filtra por "Pendente" para não depender da consulta sem filtro (F02).
    const queue = page.waitForResponse((response) => response.url().includes("/api/ites/demands/review?status="))
    await page.getByLabel("Filtrar por situação").selectOption("Pendente")

    // Esperado: a API autoriza (200) e a fila mostra as demandas pendentes.
    expect((await queue).status()).toBe(200)
    await expect(demandCard(page, demands.noJustification.code)).toBeVisible()
    await expect(page.getByText("Você não tem permissão para consultar demandas.")).toHaveCount(0)
  })
})
