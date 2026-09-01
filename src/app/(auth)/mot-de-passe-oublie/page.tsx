import Link from "next/link";
import { LogoMizan } from "@/components/LogoMizan";
import { FormulaireMotDePasseOublie } from "./FormulaireMotDePasseOublie";

export default async function MotDePasseOubliePage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string; succes?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-mizan-paper flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 mb-8 text-mizan-primary"
        >
          <LogoMizan className="h-7 w-7" />
          <span className="font-serif-editorial text-xl tracking-tight">Mizan</span>
        </Link>

        <div className="bg-white border border-mizan-border rounded-[1.75rem] shadow-sm shadow-mizan-ink/5 p-6 sm:p-8">
          <h1 className="font-serif-editorial text-2xl text-mizan-ink mb-1">
            Mot de passe oublié
          </h1>
          <p className="text-sm text-mizan-ink-soft mb-6">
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
