"use client";

import { useState } from "react";
import Link from "next/link";
import { connexion } from "../actions";
import { BoutonSoumission } from "@/components/BoutonSoumission";
import { ChampMotDePasse } from "@/components/ChampMotDePasse";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FormulaireConnexion({ erreurServeur }: { erreurServeur?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreurs, setErreurs] = useState<Record<string, string>>({});

  function valider(): boolean {
    const e: Record<string, string> = {};
    if (!email.trim()) {
      e.email = "L'adresse e-mail est requise.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      e.email = "Adresse e-mail invalide.";
    }
    if (!password) {
      e.password = "Le mot de passe est requis.";
    }
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  return (
    <form
      action={connexion}
      onSubmit={(ev) => {
        if (!valider()) ev.preventDefault();
      }}
      noValidate
      className="space-y-4"
    >
      {erreurServeur && (
        <p
          role="alert"
          className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2"
        >
          {erreurServeur}
        </p>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-mizan-ink mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!erreurs.email}
          className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 focus:border-mizan-primary-dark ${
            erreurs.email ? "border-red-400" : "border-mizan-border"
          }`}
        />
        {erreurs.email && <p className="mt-1 text-xs text-red-600">{erreurs.email}</p>}
      </div>

      <ChampMotDePasse
        name="password"
        label="Mot de passe"
        autoComplete="current-password"
        value={password}
        onChange={setPassword}
        erreur={erreurs.password}
        slotDroit={
          <Link href="/mot-de-passe-oublie" className="text-xs text-mizan-primary font-medium">
            Mot de passe oublié ?
          </Link>
        }
      />

      <BoutonSoumission chargementLabel="Connexion en cours…">Se connecter</BoutonSoumission>

      <p className="text-center text-sm text-mizan-ink-soft">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="text-mizan-primary font-medium">
          S&apos;inscrire
        </Link>
      </p>
    </form>
  );
}
