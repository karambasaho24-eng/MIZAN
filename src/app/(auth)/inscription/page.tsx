import Link from "next/link";
import { LogoMizan } from "@/components/LogoMizan";
import { FormulaireInscription } from "./FormulaireInscription";

export default async function InscriptionPage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string; type?: string }>;
}) {
  const params = await searchParams;
  const type = params.type === "entreprise" ? "entreprise" : "candidat";

  return (
    <main className="min-h-screen bg-mizan-paper flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 mb-8 text-mizan-primary"
        >
          <LogoMizan className="h-7 w-7" />
          <span className="font-serif-editorial text-xl tracking-tight">Mizan</span>
        </Link>

        <div className="bg-white border border-mizan-border rounded-[1.75rem] shadow-sm shadow-mizan-ink/5 p-6 sm:p-8">
          <h1 className="font-serif-editorial text-2xl text-mizan-ink mb-1">
            Créer un compte
          </h1>
          <p className="text-sm text-mizan-ink-soft mb-6">
            Rejoignez Mizan en quelques secondes.
          </p>

          <div
            role="tablist"
            aria-label="Type de compte"
            className="grid grid-cols-2 gap-1 mb-6 p-1 bg-mizan-primary-tint rounded-full text-sm font-medium"
          >
            <Link
              href="/inscription?type=candidat"
              role="tab"
              aria-selected={type === "candidat"}
              className={`py-2 rounded-full text-center transition focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 ${
                type === "candidat"
                  ? "bg-mizan-primary text-white shadow-sm"
                  : "text-mizan-ink-soft hover:text-mizan-ink"
              }`}
            >
              Candidat
            </Link>
            <Link
              href="/inscription?type=entreprise"
              role="tab"
              aria-selected={type === "entreprise"}
              className={`py-2 rounded-full text-center transition focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 ${
                type === "entreprise"
                  ? "bg-mizan-primary text-white shadow-sm"
                  : "text-mizan-ink-soft hover:text-mizan-ink"
              }`}
            >
              Entreprise
            </Link>
          </div>

          <FormulaireInscription type={type} erreurServeur={params.erreur} />
        </div>

        <p className="mt-6 text-center text-xs text-mizan-ink-soft/70">
          En créant un compte, vous acceptez nos conditions d&apos;utilisation.
        </p>
      </div>
    </main>
  );
}
