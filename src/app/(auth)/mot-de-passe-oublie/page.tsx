import Link from "next/link";
import { FormulaireMotDePasseOublie } from "./FormulaireMotDePasseOublie";

export default async function MotDePasseOubliePage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string; succes?: string }>;
}) {
  const params = await searchParams;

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
            Mot de passe oublié
          </h1>
          <p className="text-sm text-stone-500 mb-6">
            Renseignez votre e-mail pour recevoir un lien de réinitialisation.
          </p>

          <FormulaireMotDePasseOublie
            erreurServeur={params.erreur}
            succes={params.succes === "1"}
          />
        </div>
      </div>
    </main>
  );
}
