import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mostrarGaleria, mostrarLinhaDoTempo } from "../src/content/loja";
for (const width of [390, 1440]) {
  test("Navegação, conteúdo e galeria em " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Fund.:.Sesq.:.Ben.:.Gr.:.Ben.:.Aug.:. e Resp.:.Loj.:.Simb.:. Rocha Negra Nº 1",
    );
    await expect(page.locator(".sound")).toHaveCount(0);
    await expect(page.locator(".crest img")).toBeVisible();
    await expect(page.locator(".hero-buttons")).toHaveCount(0);
    if (width < 800) await page.getByLabel("Abrir menu").click();
    await page
      .locator(width < 800 ? ".mobile-nav" : "footer")
      .getByRole("link", { name: "Nossa Loja" })
      .click();
    await expect
      .poll(() =>
        page
          .locator("#nossa-loja")
          .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 76)),
      )
      .toBeLessThan(10);
    if (mostrarLinhaDoTempo) {
      if (width < 800) await page.getByLabel("Abrir menu").click();
      await page
        .locator(width < 800 ? ".mobile-nav" : "footer")
        .getByRole("link", { name: "História" })
        .click();
      await expect
        .poll(() =>
          page
            .locator("#historia")
            .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 76)),
        )
        .toBeLessThan(10);
      await page.getByRole("button", { name: "1873" }).click();
      await expect(page.locator(".history h3")).toHaveText(
        "Nasce a Rocha Negra",
      );
    } else {
      await expect(page.locator("#historia")).toHaveCount(0);
      await expect(page.locator('a[href="#historia"]')).toHaveCount(0);
    }
    if (mostrarGaleria) {
      const carousel = page.getByRole("region", { name: "Fotos da Loja" });
      // A rolagem suave da âncora anterior pode ainda estar terminando.
      await expect(async () => {
        await page.locator("#galeria").scrollIntoViewIfNeeded();
        await expect(carousel.locator("canvas")).toBeVisible({ timeout: 1000 });
      }).toPass({ timeout: 10000 });
      await expect(carousel).toContainText(
        "Sessão de dezembro de 2026, 1 de 12",
      );
      await carousel.press("ArrowRight");
      await expect(carousel).toContainText("Templo da Rocha Negra, 2 de 12");
      await carousel.press("ArrowLeft");
      await expect(carousel).toContainText(
        "Sessão de dezembro de 2026, 1 de 12",
      );
      const expand = page.getByRole("button", { name: "Ampliar foto" });
      await expand.click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("ArrowRight");
      await expect(page.getByRole("dialog")).toContainText(
        "Templo da Rocha Negra",
      );
      await page.keyboard.press("ArrowLeft");
      await expect(page.getByRole("dialog")).toContainText(
        "Sessão de dezembro",
      );
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(expand).toBeFocused();
    } else {
      await expect(page.locator("#galeria")).toHaveCount(0);
      await expect(page.locator('a[href$="#galeria"]')).toHaveCount(0);
    }
    await page.locator(".contact-form button").click();
    await expect(page.locator(".contact-form [role=alert]")).toHaveCount(4);
    expect(errors).toEqual([]);
  });
  test("Acessibilidade automatizada em " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const report = await new AxeBuilder({ page }).analyze();
    expect(
      report.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.locator(".mosaic button").first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });
}
test("Páginas das distinções", async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 844 });
  await page.goto("/");
  await page
    .locator(".desktop")
    .getByRole("link", { name: "Fundadora" })
    .click();
  await expect(page.locator("h1")).toHaveText("Fundadora");
  await expect(
    page.locator(".desktop").getByRole("link", { name: "Fundadora" }),
  ).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: "Semeadora de Luz" }).last().click();
  await expect(page.locator("h1")).toHaveText("Semeadora de Luz");
  const old = await request.get("/distincao/beneficiente", {
    maxRedirects: 0,
  });
  expect(old.status()).toBe(308);
  expect((await request.get("/distincao/nao-existe")).status()).toBe(404);
});
test("Sem rolagem horizontal", async ({ page }) => {
  await page.goto("/");
  for (const width of [
    320, 360, 390, 430, 600, 768, 1024, 1101, 1280, 1440, 1920,
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
  }
});
test("Privacidade e indexação", async ({ page, request }) => {
  await page.goto("/privacidade");
  await expect(page.locator("h1")).toHaveText("Política de privacidade");
  for (const path of ["/robots.txt", "/sitemap.xml"])
    expect((await request.get(path)).ok()).toBeTruthy();
});
test("Barreiras de contato sem envio externo", async ({ request, baseURL }) => {
  const path = "/api/contato";
  expect((await request.post(path, { data: {} })).status()).toBe(403);
  const headers = { origin: baseURL! };
  expect((await request.post(path, { headers, data: "texto" })).status()).toBe(
    415,
  );
  for (const data of [
    { website: "bot", elapsed: 4000 },
    { website: "", elapsed: 200 },
    { website: "", elapsed: 5000, email: "invalido" },
    { website: "", elapsed: 5000, nome: "x".repeat(18000) },
  ]) {
    expect([400, 429]).toContain(
      (await request.post(path, { headers, data })).status(),
    );
  }
});
