"use client";

import { useFormStatus } from "react-dom";

export function BoutonSoumission({
  children,
  chargementLabel,
}: {
  children: React.ReactNode;
  chargementLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="w-full bg-mizan-primary text-white rounded-xl py-2.5 text-sm font-medium hover:bg-mizan-primary-dark transition disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
    >
      {pending && (
        <svg
          className="animate-spin h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      )}
      {pending ? chargementLabel : children}
    </button>
  );
}
