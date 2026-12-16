import { expect, type Page } from "@playwright/test"
import type { TestUser } from "./api"

/**
 * Passos de interface reutilizados pelos casos de teste.
 */

/** Preenche e envia o formulário de login (tela /entrar). */
export async function fillLogin(page: Page, email: string, password: string) {
  await page.getByLabel("E-mail").fill(email)
  await page.getByLabel("Senha", { exact: true }).fill(password)
  await page.getByRole("button", { name: "Entrar" }).click()
}

/**
 * Entra na aplicação pela tela de login e abre a rota informada.
 * O acesso à rota protegida sem sessão leva ao login, que devolve o usuário
 * à rota pedida depois de autenticado.
 */
export async function loginAndOpen(page: Page, user: TestUser, path: string) {
  await page.goto(path)
  await expect(page).toHaveURL(/\/entrar/)
  await fillLogin(page, user.email, user.password)
  await expect(page).toHaveURL(new RegExp(`${path}$`))
}

/** Cartão de uma demanda na tela, localizado pelo código (ITES-XXXXXXXXXXXX). */
export function demandCard(page: Page, code: string) {
  return page.locator("article").filter({ has: page.getByRole("heading", { name: code, exact: true }) })
}

/** Lê os códigos de todas as demandas exibidas na tela. */
export async function visibleCodes(page: Page): Promise<string[]> {
  return page.locator("article h2, article h3").filter({ hasText: /^ITES-/ }).allInnerTexts()
}

/** Formato do código gerado pelo banco: ITES- seguido de 12 caracteres hexadecimais. */
export const DEMAND_CODE = /ITES-[0-9A-F]{12}/
