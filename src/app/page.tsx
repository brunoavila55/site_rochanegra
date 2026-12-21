import { getPosts, summary } from "@/lib/wordpress";
import { Stories } from "@/components/blog/cards";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import {
  Introduction,
  Principles,
  Philosophy,
  Lodge,
  Philanthropy,
} from "@/components/sections/editorial";
import { History } from "@/components/sections/history";
import { Gallery } from "@/components/sections/gallery";
import { Contacts } from "@/components/layout/contacts";
import { ContactForm } from "@/components/sections/contact-form";
import { Footer } from "@/components/layout/footer";
import { Scroll } from "@/components/animations/scroll";
import { loja, mostrarGaleria, mostrarLinhaDoTempo } from "@/content/loja";
import { siteUrl } from "@/lib/url";
import { openGraphSite } from "@/lib/share";
export const metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { ...openGraphSite, url: "/" },
};
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: loja.nome,
  url: siteUrl.href,
  email: loja.email,
  logo: new URL(loja.logo, siteUrl).href,
  sameAs: [loja.instagram, loja.facebook].filter(Boolean),
  foundingDate: "1873-06-29",
  address: {
    "@type": "PostalAddress",
    streetAddress: loja.rua,
    addressLocality: loja.cidade,
    addressRegion: loja.estado,
    addressCountry: "BR",
    postalCode: loja.cep,
  },
};
export const revalidate = 300;
export default async function Home() {
  const posts = (await getPosts()).slice(0, 6).map(summary);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      <a href="#maconaria" className="skip">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Stories posts={posts} home />
        <Introduction />
        {mostrarLinhaDoTempo && <History />}
        <Principles />
        <Philosophy />
        <Lodge />
        <Philanthropy />
        {mostrarGaleria && <Gallery />}
        <section className="chapter contact" id="contato">
          <div className="wrap split">
            <div className="copy" data-reveal="">
              <span className="kicker">Contato</span>
              <h2>Fale conosco</h2>
              <p>
                Para conhecer a Loja ou saber mais sobre sua história, entre em
                contato com a Rocha Negra.
              </p>
              <Contacts />
            </div>
            <ContactForm
              enabled={Boolean(
                process.env.RESEND_API_KEY && process.env.CONTACT_FROM,
              )}
            />
          </div>
        </section>
      </main>
      <Footer />
      <Scroll />
    </>
  );
}
