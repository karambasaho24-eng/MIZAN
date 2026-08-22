"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ChampMotDePasse } from "@/components/ChampMotDePasse";

export default function ReinitialiserMotDePassePage() {
  const router = useRouter();
  const supabase = createClient();

  const [pret, setPret] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [chargement, setChargement] = useState(false);
  const [succes, setSucces] = useState(false);

  useEffect(() => {
    // La session de récupération est posée par /auth/callback avant d'arriver ici
    supabase.auth.getSession().then(({ data }) => {
      setPret(!!data.session);
    });
  }, [supabase]);

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!password || password.length < 8) {
      e.password = "Au moins 8 caractères requis.";
    }
    if (confirmation !== password) {
      e.password_confirmation = "Les mots de passe ne correspondent pas.";
    }
    setErreurs(e);
    if (Object.keys(e).length > 0) return;

    setChargement(true);
    const { error } = await supabase.auth.updateUser({ password });
    setChargement(false);

    if (error) {
      setErreurs({ global: "Une erreur est survenue. Merci de refaire la demande." });
      return;
    }

    setSucces(true);
    setTimeout(() => router.push("/redirection"), 1500);
  }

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
            Nouveau mot de passe
          </h1>

          {!pret ? (
            <p className="text-sm text-stone-500 mt-4">
              Vérification du lien en cours…
            </p>
          ) : succes ? (
            <p className="text-sm text-emerald-900 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 mt-4">
              Mot de passe mis à jour. Redirection…
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4 mt-6">
              {erreurs.global && (
                <p
                  role="alert"
                  className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2"
                >
                  {erreurs.global}
                </p>
              )}

              <ChampMotDePasse
                name="password"
                label="Nouveau mot de passe"
                autoComplete="new-password"
                minLength={8}
                value={password}
                onChange={setPassword}
                erreur={erreurs.password}
              />
              <ChampMotDePasse
                name="password_confirmation"
                label="Confirmer le mot de passe"
                autoComplete="new-password"
                value={confirmation}
                onChange={setConfirmation}
                erreur={erreurs.password_confirmation}
              />

              <button
                type="submit"
                disabled={chargement}
                className="w-full bg-emerald-900 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-emerald-800 transition disabled:opacity-60"
              >
                {chargement ? "Mise à jour…" : "Mettre à jour le mot de passe"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
