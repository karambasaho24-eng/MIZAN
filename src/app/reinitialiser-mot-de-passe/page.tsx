"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ChampMotDePasse } from "@/components/ChampMotDePasse";
import { LogoMizan } from "@/components/LogoMizan";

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
    <main className="min-h-screen bg-mizan-paper flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2 mb-8 text-mizan-primary">
          <LogoMizan className="h-7 w-7" />
          <span className="font-serif-editorial text-xl tracking-tight">Mizan</span>
        </Link>

        <div className="bg-white border border-mizan-border rounded-[1.75rem] shadow-sm shadow-mizan-ink/5 p-6 sm:p-8">
          <h1 className="font-serif-editorial text-2xl text-mizan-ink mb-1">
            Nouveau mot de passe
          </h1>

          {!pret ? (
            <p className="text-sm text-mizan-ink-soft mt-4">
              Vérification du lien en cours…
            </p>
          ) : succes ? (
            <p className="text-sm text-mizan-primary bg-mizan-primary-tint border border-mizan-primary/10 rounded-xl px-3 py-2 mt-4">
              Mot de passe mis à jour. Redirection…
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4 mt-6">
              {erreurs.global && (
                <p
                  role="alert"
                  className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2"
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
                className="w-full bg-mizan-primary text-white rounded-xl py-2.5 text-sm font-medium hover:bg-mizan-primary-dark transition disabled:opacity-60"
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
