"use client";

import { useId, useState } from "react";

export function ChampMotDePasse({
  name,
  label,
  autoComplete,
  minLength,
  value,
  onChange,
  erreur,
  slotDroit,
}: {
  name: string;
  label: string;
  autoComplete?: string;
  minLength?: number;
  value?: string;
  onChange?: (v: string) => void;
  erreur?: string;
  slotDroit?: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const id = useId();
  const erreurId = `${id}-erreur`;

  return (
    <div>
      {(label || slotDroit) && (
        <div className="flex items-center justify-between mb-1">
          {label && (
            <label htmlFor={id} className="block text-sm font-medium text-mizan-ink">
              {label}
            </label>
          )}
          {slotDroit}
        </div>
      )}
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          aria-invalid={!!erreur}
          aria-describedby={erreur ? erreurId : undefined}
          className={`w-full rounded-xl border px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 focus:border-mizan-primary-dark ${
            erreur ? "border-red-400" : "border-mizan-border"
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-mizan-ink-soft hover:text-stone-600 p-1 focus:outline-none focus:ring-2 focus:ring-mizan-primary/30 rounded"
        >
          {visible ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17.94 17.94A10.94 10.94 0 0112 20c-7 0-10-8-10-8a18.5 18.5 0 015.06-5.94M9.9 4.24A10.94 10.94 0 0112 4c7 0 10 8 10 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>
      {erreur && (
        <p id={erreurId} className="mt-1 text-xs text-red-600">
          {erreur}
        </p>
      )}
    </div>
  );
}
