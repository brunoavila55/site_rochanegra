import { expect, test } from "@playwright/test";
import { POST } from "../src/app/api/contato/route";

test("Validação, respostas do Resend e limite da API, sem tráfego externo", async () => {
  const fetchOriginal = globalThis.fetch;
  const envOriginal = process.env;
  const sent: Record<string, unknown>[] = [];
  let accepted = true;
  const payload = {
    website: "",
    elapsed: 3000,
    nome: "Visitante",
    email: "teste@example.org",
    assunto: "Visita",
    mensagem: "Gostaria de saber mais.",
  };
  const origin = "https://example.org";
  function request(data: typeof payload) {
    return POST(
      new Request(origin + "/api/contato", {
        method: "POST",
        headers: { origin, "content-type": "application/json" },
        body: JSON.stringify(data),
      }),
    );
  }
  try {
    process.env = {
      ...envOriginal,
      VERCEL: "",
      RESEND_API_KEY: "",
      CONTACT_FROM: "Site <site@example.org>",
      CONTACT_TO: "loja@example.org",
    };
    globalThis.fetch = async (_url, init) => {
      sent.push(JSON.parse(String(init?.body)));
      return accepted
        ? Response.json({ id: "mock" })
        : Response.json(
            { message: "Erro simulado", name: "validation_error" },
            { status: 422 },
          );
    };
    expect((await request(payload)).status).toBe(503);
    process.env.RESEND_API_KEY = "re_simulada";
    expect((await request({ ...payload, website: "spam" })).status).toBe(400);
    expect(
      (await request({ ...payload, assunto: "Texto\nInválido" })).status,
    ).toBe(400);
    expect((await request(payload)).status).toBe(200);
    expect(sent[0]).toMatchObject({
      to: "loja@example.org",
      reply_to: payload.email,
      subject: "[Site] Visita",
    });
    accepted = false;
    expect((await request(payload)).status).toBe(502);
    expect((await request(payload)).status).toBe(429);
    expect(sent).toHaveLength(2);
  } finally {
    process.env = envOriginal;
    globalThis.fetch = fetchOriginal;
  }
});
