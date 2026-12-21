import { loja, mostrarGaleria, navegacao } from "@/content/loja";
import { Brand } from "./brand";
import { Contacts } from "./contacts";
import { ArrowUp } from "lucide-react";
export function Footer({ blog = false }: { blog?: boolean }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <Brand blog={blog} />
          <nav aria-label="Rodapé">
            {[
              ...navegacao,
              ...(mostrarGaleria ? [["galeria", "Galeria"]] : []),
            ].map(([id, title]) => (
              <a
                href={id === "blog" ? "/blog" : (blog ? "/#" : "#") + id}
                key={id}
              >
                {title}
              </a>
            ))}
          </nav>
          <Contacts />
        </div>
        <div className="legal">
          <span>
            © {new Date().getFullYear()} {loja.nome}. Todos os direitos
            reservados.
          </span>
          <a href="/privacidade">Política de privacidade</a>
          <a
            href={blog ? "#topo" : "#inicio"}
            aria-label="Voltar ao início"
            className="round-btn"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
