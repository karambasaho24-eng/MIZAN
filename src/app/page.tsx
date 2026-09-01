import Link from "next/link";
import { LogoMizan } from "@/components/LogoMizan";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <main className="min-h-screen bg-mizan-paper text-mizan-ink">
      <header className="border-b border-mizan-border/70">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-mizan-primary">
            <LogoMizan className="h-7 w-7" />
            <span className="font-serif-editorial text-xl tracking-tight">Mizan</span>
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/connexion"
              className="text-mizan-ink-soft hover:text-mizan-ink transition px-3 py-2"
            >
              Connexion
            </Link>
            <Link
              href="/inscription"
              className="bg-mizan-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-mizan-primary-dark transition"
            >
              Créer un compte
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero asymétrique */}
      <section className="max-w-6xl mx-auto px-6 pt-16 sm:pt-24 pb-20 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-mizan-gold bg-mizan-gold-soft px-3 py-1.5 rounded-full">
            Recrutement &amp; convictions
          </span>
          <h1 className="font-serif-editorial mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-mizan-ink">
            Un emploi qui respecte
            <br />
            vos convictions.
          </h1>
          <p className="mt-6 text-lg text-mizan-ink-soft max-w-xl leading-relaxed">
            Mizan vous permet de déclarer vos critères professionnels — alcool,
            porc, pauses, horaires — et de voir la compatibilité d&apos;un poste
            avant même de postuler.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/inscription?type=candidat"
              className="bg-mizan-primary text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-mizan-primary-dark transition shadow-[0_8px_24px_-8px_rgba(13,59,46,0.5)]"
            >
              Je cherche un emploi
            </Link>
            <Link
              href="/inscription?type=entreprise"
              className="border border-mizan-ink/15 text-mizan-ink px-6 py-3.5 rounded-full text-sm font-medium hover:border-mizan-ink/30 hover:bg-white transition"
            >
              Je recrute
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-[2rem] bg-mizan-primary mizan-grain flex items-center justify-center overflow-hidden">
            <LogoMizan className="h-40 w-40 text-mizan-gold-soft" />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-white border border-mizan-border rounded-2xl px-5 py-4 shadow-lg shadow-mizan-ink/5 max-w-[13rem]">
            <p className="text-xs text-mizan-ink-soft leading-snug">
              <span className="text-mizan-primary font-semibold">✅ Compatible</span>
              <br />
              Pas d&apos;alcool · Pause prière · Vendredi aménagé
            </p>
          </div>
        </div>
      </section>

      {/* Section principe */}
      <section className="border-y border-mizan-border/70 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <RevealOnScroll>
            <p className="font-serif-editorial text-2xl sm:text-3xl max-w-3xl text-mizan-ink leading-snug">
              Mizan ne vous demande pas vos convictions.
              <span className="text-mizan-ink-soft"> Il vous demande vos critères professionnels — et laisse chaque poste parler de lui-même.</span>
            </p>
          </RevealOnScroll>

          <div className="mt-16 grid sm:grid-cols-3 gap-10">
            {[
              {
                n: "01",
                titre: "Déclarez vos critères",
                texte: "Alcool, porc, pauses, horaires, environnement halal, végétarien ou végan — vous choisissez ce qui compte pour vous.",
              },
              {
                n: "02",
                titre: "Voyez avant de postuler",
                texte: "Chaque entreprise renseigne les caractéristiques réelles du poste. Plus de mauvaise surprise après l'embauche.",
              },
              {
                n: "03",
                titre: "CV séparé, sous contrôle",
                texte: "Votre CV reste professionnel et classique. Vos préférences ne sont jamais partagées sans votre accord.",
              },
            ].map((f, i) => (
              <RevealOnScroll key={f.n} delayMs={i * 120}>
                <div className="border-t border-mizan-border pt-5">
                  <span className="font-serif-editorial text-mizan-gold text-sm">
                    {f.n}
                  </span>
                  <h3 className="font-semibold text-mizan-ink mt-2 mb-2">
                    {f.titre}
                  </h3>
                  <p className="text-sm text-mizan-ink-soft leading-relaxed">
                    {f.texte}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <RevealOnScroll>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-mizan-ink max-w-2xl mx-auto leading-tight">
            Trouvez un emploi compatible avec qui vous êtes.
          </h2>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/inscription"
              className="bg-mizan-primary text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-mizan-primary-dark transition"
            >
              Commencer gratuitement
            </Link>
          </div>
        </RevealOnScroll>
      </section>

      <footer className="border-t border-mizan-border/70">
        <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-mizan-ink-soft flex items-center justify-between">
          <span className="flex items-center gap-2">
            <LogoMizan className="h-4 w-4" /> Mizan
          </span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
