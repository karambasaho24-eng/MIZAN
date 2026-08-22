import Link from "next/link";
import { FormulaireInscription } from "./FormulaireInscription";

export default async function InscriptionPage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string; type?: string }>;
}) {
  const params = await searchParams;
  const type = params.type === "entreprise" ? "entreprise" : "candidat";

  return (
    <main className="min-h-screen bg-gradient-to-b from-emerald-50/40 via-stone-50 to-stone-50 flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="block text-center mb-8">
          <span className="text-2xl font-semibold tracking-tight text-emerald-900">
            Mizan
          </span>
        </Link>

        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm shadow-stone-200/50 p-6 sm:p-8">
          <h1 className="text-xl font-semibold text-stone-900 mb-1">
            Créer un compte
          </h1>
          <p className="text-sm text-stone-500 mb-6">
            Rejoignez Mizan en quelques secondes.
          </p>

          <div
            role="tablist"
            aria-label="Type de compte"
            className="grid grid-cols-2 gap-2 mb-6 p-1 bg-stone-100 rounded-xl text-sm font-medium"
          >
            <Link
              href="/inscription?type=candidat"
              role="tab"
              aria-selected={type === "candidat"}
              className={`py-2 rounded-lg text-center transition focus:outline-none focus:ring-2 focus:ring-emerald-800/40 ${
                type === "candidat"
                  ? "bg-white shadow-sm text-emerald-900"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              Candidat
            </Link>
            <Link
              href="/inscription?type=entreprise"
              role="tab"
              aria-selected={type === "entreprise"}
              className={`py-2 rounded-lg text-center transition focus:outline-none focus:ring-2 focus:ring-emerald-800/40 ${
                type === "entreprise"
                  ? "bg-white shadow-sm text-emerald-900"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              Entreprise
            </Link>
          </div>

          <FormulaireInscription type={type} erreurServeur={params.erreur} />
        </div>

        <p className="mt-6 text-center text-xs text-stone-400">
          En créant un compte, vous acceptez nos conditions d&apos;utilisation.
        </p>
      </div>
    </main>
  );
}
