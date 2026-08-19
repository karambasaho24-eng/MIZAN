import Link from "next/link";
import { connexion } from "../actions";

export default async function ConnexionPage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>;
}) {
  const params = await searchParams;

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
            Connexion
          </h1>
          <p className="text-sm text-stone-500 mb-6">
            Accédez à votre espace Mizan.
          </p>

          {params.erreur && (
            <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {params.erreur}
            </p>
          )}

          <form action={connexion} className="space-y-4">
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
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800/30 focus:border-emerald-800"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-900 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-emerald-800 transition"
            >
              Se connecter
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            Pas encore de compte ?{" "}
            <Link href="/inscription" className="text-emerald-900 font-medium">
              S&apos;inscrire
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
