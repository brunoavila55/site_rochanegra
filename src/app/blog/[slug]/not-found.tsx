import Link from "next/link";
export default function Missing() {
  return (
    <div className="chapter wrap privacy">
      <h1>Publicação não encontrada</h1>
      <Link href="/blog" className="inline-link">
        Voltar ao blog
      </Link>
    </div>
  );
}
