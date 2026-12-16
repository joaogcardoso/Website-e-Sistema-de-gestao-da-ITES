import { expect, test } from "@playwright/test"

/**
 * ST05 — Consultar o portal institucional (HU01; RB07 e RNF04)
 * Procedimento: PT05. Casos: CT22 a CT24.
 *
 * Técnica: classes de equivalência sobre o estado da página
 * (publicada | cadastrada sem publicação | inexistente). Nenhum caso
 * exige login: o visitante não está autenticado.
 */
test.describe("ST05 - Portal público", () => {
  test("CT22 - Visitante vê a página inicial publicada sem fazer login", { tag: "@HU01" }, async ({ page }) => {
    const home = page.waitForResponse((response) => response.url().endsWith("/api/ites/pages/inicio"))
    await page.goto("/")

    // Esperado: a versão publicada da página inicial é entregue e exibida.
    expect((await home).status()).toBe(200)
    const header = page.locator("header.ites-header")
    await expect(header.getByText("ITES · IFRJ Niterói")).toBeVisible()
    await expect(page.getByText("Portal temporariamente indisponível")).toHaveCount(0)
    await expect(page.getByText("Carregando portal institucional…")).toHaveCount(0)
    await expect(header.getByRole("link", { name: "Entrar" })).toBeVisible()
  })

  test("CT23 - Página cadastrada sem versão publicada não exibe conteúdo", { tag: "@HU01" }, async ({ page, request }) => {
    // Pré-condição: localizar uma página institucional ainda não publicada.
    const pages = (await (await request.get("/api/ites/pages")).json()) as { slug: string; title: string }[]
    let unpublished: { slug: string; title: string } | undefined
    for (const candidate of pages) {
      if ((await request.get(`/api/ites/pages/${candidate.slug}`)).status() === 404) {
        unpublished = candidate
        break
      }
    }
    test.skip(!unpublished, "Todas as páginas já estão publicadas neste ambiente.")

    await page.goto(`/institucional/${unpublished!.slug}`)

    // Esperado: aviso de página não publicada e nenhum conteúdo de rascunho.
    await expect(page.getByRole("status")).toHaveText("Esta página ainda não foi publicada.")
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("")
  })

  test("CT24 - Endereço de página inexistente informa que não há publicação", { tag: "@HU01" }, async ({ page }) => {
    await page.goto("/institucional/pagina-que-nao-existe-e2e")

    await expect(page.getByRole("status")).toHaveText("Esta página ainda não foi publicada.")
    await expect(page.locator("header.ites-header").getByRole("link", { name: "Enviar demanda" })).toBeVisible()
  })
})
