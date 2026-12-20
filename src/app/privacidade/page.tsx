import Link from "next/link";
import { loja } from "@/content/loja";
import { ArrowLeft } from "lucide-react";
export const metadata = {
  title: "Política de privacidade",
  alternates: { canonical: "/privacidade" },
  description: "Como a Rocha Negra trata os dados enviados pelo site.",
};
export default function Privacy() {
  return (
    <main className="chapter wrap privacy copy">
      <Link className="inline-link" href="/#contato">
        <ArrowLeft size={16} /> Voltar ao site
      </Link>
      <h1>Política de privacidade</h1>
      <p>
        Este site público da {loja.nome} permite conhecer a instituição sem
        criar uma conta.
      </p>
      <h2>Mensagens</h2>
      <p>
        O nome, e-mail, assunto e conteúdo da mensagem servem para receber e
        responder ao seu contato. Evite incluir dados sensíveis ou informações
        de terceiros.
      </p>
      <p>
        Quando o botão indica “Preparar e-mail”, o rascunho é aberto no seu
        dispositivo e o envio depende de você. Quando o envio direto está ativo,
        o serviço Resend processa a mensagem para entregá-la à caixa postal da
        Loja.
      </p>
      <h2>Navegação e proteção</h2>
      <p>
        O site não utiliza cookies de publicidade nem mantém um banco de dados
        de visitantes. A hospedagem pode processar registros técnicos de acesso,
        como endereço IP, data e hora. Para conter abusos, o envio direto usa
        contadores temporários de tentativas por endereço IP.
      </p>
      <p>
        Ao abrir um link para mapas, fontes externas ou redes sociais, passam a
        valer as práticas de privacidade do respectivo serviço.
      </p>
      <h2>Solicitações</h2>
      <p>
        As mensagens enviadas podem permanecer na caixa de e-mail institucional.
        Para tirar dúvidas ou solicitar acesso, correção ou exclusão dos seus
        dados, escreva para <a href={"mailto:" + loja.email}>{loja.email}</a>.
      </p>
    </main>
  );
}
