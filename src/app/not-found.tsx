import { Header } from "@/components/Header";
import { thankYou } from "@/content";

export default function NotFound() {
  return (
    <>
      <Header variant="minimal" />
      <main className="bg-flex-black">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="font-title text-5xl">
            <span className="text-chrome">Pagina non trovata</span>
          </h1>
          <p className="mt-4 text-lg text-white/85">L&apos;indirizzo che hai aperto non esiste.</p>
          <a href="/" className="btn-primary mt-8">
            {thankYou.backHome}
          </a>
        </div>
      </main>
    </>
  );
}
