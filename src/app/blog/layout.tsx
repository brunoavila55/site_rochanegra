import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div id="topo">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header blog />
      <main id="conteudo">{children}</main>
      <Footer blog />
    </div>
  );
}
