import Link from "next/link";
import { LogoMizan } from "@/components/LogoMizan";

export default function VerifiezVosEmailsPage() {
  return (
    <main className="min-h-screen bg-mizan-paper flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md text-center">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 mb-8 text-mizan-primary"
        >
          <LogoMizan className="h-7 w-7" />
          <span className="font-serif-editorial text-xl tracking-tight">Mizan</span>
        </Link>

        <div className="bg-white border border-mizan-border rounded-[1.75rem] shadow-sm shadow-mizan-ink/5 p-8">
          <div className="mx-auto h-12 w-12 rounded-full bg-mizan-primary-tint flex items-center justify-center mb-5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--mizan-primary)" strokeWidth="2">
              <path d="M4 4h16v16H4z" opacity="0" />
              <path d="M22 6 12 13 2 6" />
              <path d="M2 6h20v12H2z" />
            </svg>
          </div>
          <h1 className="font-serif-editorial text-2xl text-mizan-ink mb-2">
            Vérifiez votre boîte mail
          </h1>
          <p className="text-sm text-mizan-ink-soft leading-relaxed">
            Un e-mail de confirmation vient de vous être envoyé. Cliquez sur le
            lien qu&apos;il contient pour activer votre compte Mizan.
          </p>
          <Link
            href="/connexion"
            className="mt-6 inline-block text-sm text-mizan-primary font-medium"
          >
            ← Retour à la connexion
          </Link>
        </div>
      </div>
    </main>
  );
}
