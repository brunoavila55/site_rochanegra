import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readWordPress, parsePosts, mediaUrl } from "../src/lib/wordpress";
import archive from "../src/content/blog/acervo.json" with { type: "json" };

test("WordPress inclui posts novos, respeita categorias e ignora publicações restritas", async () => {
  const original = globalThis.fetch;
  const record = {
    ...archive[0],
    id: 975,
    slug: "publicacao-nova",
    title: { rendered: "Nova &amp; pública" },
    _embedded: {
      "wp:term": [[{ slug: "agenda", taxonomy: "category", name: "Agenda" }]],
    },
  };
  let visible = false;
  try {
    globalThis.fetch = async (url) => {
      const page = new URL(String(url)).searchParams.get("page");
      return Response.json(
        page === "2"
          ? [archive[1]]
          : visible
            ? [record, ...archive.slice(0, 1)]
            : archive.slice(0, 1),
        { headers: { "X-WP-TotalPages": "2" } },
      );
    };
    expect(await readWordPress()).toHaveLength(2);
    visible = true;
    const posts = await readWordPress();
    expect(posts).toHaveLength(3);
    expect(posts[0]).toMatchObject({
      title: "Nova & pública",
      category: "Agenda",
    });
    expect(posts.find((post) => post.slug === record.slug)?.title).toBe(
      "Nova & pública",
    );
    expect(
      parsePosts([
        { ...record, status: "draft" },
        { ...record, content: { ...record.content, protected: true } },
      ]),
    ).toHaveLength(0);
    expect(mediaUrl("https://example.org/file.jpg")).toBeUndefined();
  } finally {
    globalThis.fetch = original;
  }
});
test("RSS, sitemap, redirecionamento e páginas do acervo", async ({
  request,
}) => {
  const rss = await (await request.get("/feed.xml")).text();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(rss).toContain("<rss");
  expect(sitemap).toContain("/blog/");
  const redirect = await request.get("/artigo/" + archive[0].slug, {
    maxRedirects: 0,
  });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toContain("/blog/" + archive[0].slug);
  for (const p of archive) {
    const res = await request.get("/blog/" + p.slug);
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("BlogPosting");
  }
  expect(
    (await request.get("/blog/esta-publicacao-nao-existe-000")).status(),
  ).toBe(404);
});
for (const width of [390, 1440]) {
  test("Blog em " + width, async ({ page, context }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 250));
    });
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("#blog .story")).toHaveCount(3);
    if (width === 390) await page.getByLabel("Abrir menu").click();
    await page
      .locator(width === 390 ? ".mobile-nav" : "footer")
      .getByRole("link", { name: "Blog" })
      .click();
    await expect(page.locator("h1")).toHaveText("Blog da Loja");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const axe = async () =>
      expect(
        (await new AxeBuilder({ page }).analyze()).violations.map((v) => [
          v.id,
          v.nodes[0].target,
        ]),
      ).toEqual([]);
    await axe();
    await page.getByLabel("Próxima página").click();
    await expect(page).toHaveURL(/pagina=2/);
    await page.getByRole("button", { name: "Filantropia" }).click();
    await expect(page.locator(".featured .post-meta")).toContainText(
      "Filantropia",
    );
    const search = page.getByLabel("Buscar publicações");
    await search.fill("palavra-inexistente-000");
    await expect(page.locator(".no-posts")).toBeVisible();
    await page.getByText("Limpar filtros").click();
    await search.fill("renovacao");
    await page.reload();
    await expect(search).toHaveValue("renovacao");
    const title = await page.locator(".featured h2").innerText();
    await page.locator(".featured a").click();
    await expect(page.locator("h1")).toHaveText(title);
    await expect(page.locator(".article-body")).toContainText("dezembro");
    await page.getByRole("button", { name: "Copiar link" }).first().click();
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(page.url());
    await axe();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.getByRole("link", { name: "Voltar ao blog" }).click();
    await expect(page).toHaveURL(/\/blog$/);
    expect(errors).toEqual([]);
  });
}
