"use client";

import { useState } from "react";
import Link from "next/link";
import { demanderReinitialisationMotDePasse } from "../actions";
import { BoutonSoumission } from "@/components/BoutonSoumission";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FormulaireMotDePasseOublie({
  erreurServeur,
  succes,
}: {
  erreurServeur?: string;
  succes?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [erreur, setErreur] = useState<string | undefined>();

  if (succes) {
    return (
      <div>
        <p className="text-sm text-mizan-primary bg-mizan-primary-tint border border-mizan-primary/10 rounded-xl px-3 py-2">
          Si un compte existe avec cette adresse e-mail, un lien de réinitialisation vient
          d&apos;être envoyé. Vérifiez votre boîte de réception (et vos spams).
        </p>
        <Link
          href="/connexion"
          className="mt-4 inline-block text-sm text-mizan-primary font-medium"
        >
          ← Retour à la connexion
        </Link>
      </div>
    );
  }

  return (
    <form
      action={demanderReinitialisationMotDePasse}
      onSubmit={(ev) => {
        if (!email.trim()) {
          setErreur("L'adresse e-mail est requise.");
          ev.preventDefault();
        } else if (!EMAIL_REGEX.test(email.trim())) {
          setErreur("Adresse e-mail invalide.");
          ev.preventDefault();
        }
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
          aria-invalid={!!erreur}
          className={`w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 focus:border-mizan-primary-dark ${
            erreur ? "border-red-400" : "border-mizan-border"
          }`}
        />
        {erreur && <p className="mt-1 text-xs text-red-600">{erreur}</p>}
      </div>

      <BoutonSoumission chargementLabel="Envoi en cours…">
        Envoyer le lien de réinitialisation
      </BoutonSoumission>

      <p className="text-center text-sm text-mizan-ink-soft">
        <Link href="/connexion" className="text-mizan-primary font-medium">
          ← Retour à la connexion
        </Link>
      </p>
    </form>
  );
}
