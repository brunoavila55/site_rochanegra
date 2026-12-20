import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { loja } from "@/content/loja";
export function Contacts() {
  return (
    <address>
      <a href={loja.mapa}>
        <MapPin size={19} />
        <span>
          {loja.rua}
          <br />
          {loja.cidade}, {loja.estado} · {loja.cep}
        </span>
      </a>
      <a href={"mailto:" + loja.email}>
        <Mail size={19} />
        {loja.email}
      </a>
      <div className="socials">
        {[
          ["Instagram", loja.instagram],
          ["Facebook", loja.facebook],
          ["WhatsApp", loja.whatsapp],
        ].map(([name, url]) =>
          url ? (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              {name} <ArrowUpRight size={14} />
            </a>
          ) : null,
        )}
      </div>
    </address>
  );
}
