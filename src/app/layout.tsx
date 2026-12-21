import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/url";
import { loja } from "@/content/loja";
import {
  descricaoSite,
  openGraphSite,
  tituloSite,
  twitterSite,
} from "@/lib/share";
import "@/styles/globals.css";
const cinzel = localFont({
  src: "../../node_modules/@fontsource-variable/cinzel/files/cinzel-latin-wght-normal.woff2",
  weight: "400 900",
  variable: "--cinzel",
});
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
});
const cormorant = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--cormorant",
});
export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  // Título da guia na home; as outras páginas usam o template.
  title: {
    default: tituloSite,
    template: "%s | " + loja.nomeCurto,
  },
  description: descricaoSite,
  openGraph: openGraphSite,
  twitter: twitterSite,
};
export const viewport: Viewport = { themeColor: "#080b10" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={
        cinzel.variable + " " + inter.variable + " " + cormorant.variable
      }
    >
      <body>{children}</body>
    </html>
  );
}
