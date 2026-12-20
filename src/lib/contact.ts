import { z } from "zod";
const line = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, "Preencha com pelo menos " + min + " caracteres.")
    .max(max, "Use até " + max + " caracteres.")
    .regex(/^[^\r\n]+$/, "Use uma única linha.");
export const schema = z.object({
  nome: line(2, 100),
  email: z
    .string()
    .trim()
    .max(254, "Use até 254 caracteres.")
    .pipe(z.email("Informe um e-mail válido.")),
  assunto: line(3, 120),
  mensagem: z
    .string()
    .trim()
    .min(10, "Escreva ao menos 10 caracteres.")
    .max(3000, "Use até 3.000 caracteres."),
});
export type ContactData = z.infer<typeof schema>;
export function message(data: ContactData) {
  return data.nome + " <" + data.email + ">\n\n" + data.mensagem;
}
