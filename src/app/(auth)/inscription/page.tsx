import Link from "next/link";
import { inscription } from "../actions";

export default async function InscriptionPage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string; type?: string }>;
}) {
  const params = await searchParams;
  const type = params.type === "entreprise" ? "entreprise" : "candidat";

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="block text-center mb-8">
          <span className="text-2xl font-semibold tracking-tight text-emerald-900">
            Mizan
          </span>
        </Link>

        <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-8">
          <h1 className="text-xl font-semibold text-stone-900 mb-1">
            Créer un compte
          </h1>
          <p className="text-sm text-stone-500 mb-6">
            Rejoignez Mizan en quelques secondes.
          </p>

          <div className="grid grid-cols-2 gap-2 mb-6 p-1 bg-stone-100 rounded-xl text-sm font-medium">
            <Link
              href="/inscription?type=candidat"
              className={`py-2 rounded-lg text-center transition ${
                type === "candidat"
                  ? "bg-white shadow-sm text-emerald-900"
                  : "text-stone-500"
              }`}
            >
              Candidat
            </Link>
            <Link
              href="/inscription?type=entreprise"
              className={`py-2 rounded-lg text-center transition ${
                type === "entreprise"
                  ? "bg-white shadow-sm text-emerald-900"
                  : "text-stone-500"
              }`}
            >
              Entreprise
            </Link>
          </div>

          {params.erreur && (
            <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {params.erreur}
            </p>
          )}

          <form action={inscription} className="space-y-4">
            <input type="hidden" name="account_type" value={type} />

            {type === "candidat" ? (
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Nom complet
                </label>
                <input
                  name="full_name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800/30 focus:border-emerald-800"
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Nom de l&apos;entreprise
                </label>
                <input
                  name="company_name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800/30 focus:border-emerald-800"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800/30 focus:border-emerald-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                Mot de passe
              </label>
              <input
                name="password"
                type="password"
                required
                minLength={8}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800/30 focus:border-emerald-800"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-900 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-emerald-800 transition"
            >
              Créer mon compte
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            Déjà un compte ?{" "}
            <Link href="/connexion" className="text-emerald-900 font-medium">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
