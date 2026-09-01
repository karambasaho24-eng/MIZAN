"use client";

import { useState } from "react";
import Link from "next/link";
import { inscription } from "../actions";
import { BoutonSoumission } from "@/components/BoutonSoumission";
import { ChampMotDePasse } from "@/components/ChampMotDePasse";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FormulaireInscription({
  type,
  erreurServeur,
}: {
  type: "candidat" | "entreprise";
  erreurServeur?: string;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [erreurs, setErreurs] = useState<Record<string, string>>({});

  function valider(): boolean {
    const e: Record<string, string> = {};

    if (type === "candidat") {
      if (!firstName.trim()) e.first_name = "Le prénom est requis.";
      if (!lastName.trim()) e.last_name = "Le nom est requis.";
    } else {
      if (!companyName.trim()) e.company_name = "Le nom de l'entreprise est requis.";
    }

    if (!email.trim()) {
      e.email = "L'adresse e-mail est requise.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      e.email = "Adresse e-mail invalide.";
    }

    if (!password) {
      e.password = "Le mot de passe est requis.";
    } else if (password.length < 8) {
      e.password = "Au moins 8 caractères requis.";
    }

    if (confirmation !== password) {
      e.password_confirmation = "Les mots de passe ne correspondent pas.";
    }

    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  return (
    <form
      action={inscription}
      onSubmit={(ev) => {
        if (!valider()) ev.preventDefault();
      }}
      noValidate
      className="space-y-4"
    >
      <input type="hidden" name="account_type" value={type} />

      {erreurServeur && (
        <p
          role="alert"
          className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2"
        >
          {erreurServeur}
        </p>
      )}

      {type === "candidat" ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="first_name" className="block text-sm font-medium text-mizan-ink mb-1">
              Prénom
            </label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              aria-invalid={!!erreurs.first_name}
              className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 focus:border-mizan-primary-dark ${
                erreurs.first_name ? "border-red-400" : "border-mizan-border"
              }`}
            />
            {erreurs.first_name && (
              <p className="mt-1 text-xs text-red-600">{erreurs.first_name}</p>
            )}
          </div>
          <div>
            <label htmlFor="last_name" className="block text-sm font-medium text-mizan-ink mb-1">
              Nom
            </label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              aria-invalid={!!erreurs.last_name}
              className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 focus:border-mizan-primary-dark ${
                erreurs.last_name ? "border-red-400" : "border-mizan-border"
              }`}
            />
            {erreurs.last_name && (
              <p className="mt-1 text-xs text-red-600">{erreurs.last_name}</p>
            )}
          </div>
        </div>
      ) : (
        <div>
          <label htmlFor="company_name" className="block text-sm font-medium text-mizan-ink mb-1">
            Nom de l&apos;entreprise
          </label>
          <input
            id="company_name"
            name="company_name"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            aria-invalid={!!erreurs.company_name}
            className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 focus:border-mizan-primary-dark ${
              erreurs.company_name ? "border-red-400" : "border-mizan-border"
            }`}
          />
          {erreurs.company_name && (
            <p className="mt-1 text-xs text-red-600">{erreurs.company_name}</p>
          )}
        </div>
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

      <BoutonSoumission chargementLabel="Inscription en cours…">
        Créer mon compte
      </BoutonSoumission>

      <p className="text-center text-sm text-mizan-ink-soft">
        Déjà un compte ?{" "}
        <Link href="/connexion" className="text-mizan-primary font-medium">
          Se connecter
        </Link>
      </p>
    </form>
  );
}
