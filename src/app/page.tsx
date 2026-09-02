import Image from "next/image";
import Link from "next/link";
import { LogoMizan } from "@/components/LogoMizan";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { BadgeCompat } from "@/components/BadgeCompat";
import { SearchMockup } from "@/components/SearchMockup";

export default function Home() {
  return (
    <main className="min-h-screen bg-mizan-paper text-mizan-ink overflow-x-clip">
      <header className="border-b border-mizan-border/70 sticky top-0 z-40 bg-mizan-paper/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-mizan-primary">
            <LogoMizan className="h-7 w-7" />
            <span className="font-serif-editorial text-xl tracking-tight">Mizan</span>
          </Link>
          <nav className="hidden sm:flex items-center gap-3 text-sm">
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

      <section className="relative max-w-6xl mx-auto px-6 pt-16 sm:pt-24 pb-24">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-mizan-gold bg-mizan-gold-soft px-3 py-1.5 rounded-full">
              Recrutement &amp; convictions
            </span>
            <h1 className="font-serif-editorial mt-6 text-4xl sm:text-5xl lg:text-[3.3rem] leading-[1.08] tracking-tight text-mizan-ink">
              Un emploi qui respecte
              <br />
              vos convictions.
            </h1>
            <p className="mt-6 text-lg text-mizan-ink-soft max-w-xl leading-relaxed">
              Mizan vous permet de déclarer vos critères professionnels —
              alcool, porc, pauses, horaires — et de voir la compatibilité
              d&apos;un poste avant même de postuler.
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

          <div className="relative lg:pl-4">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-mizan-ink/15 lg:translate-x-6">
              <Image
                src="/photos/coding-office.png"
                alt="Développeuse portant un hijab, travaillant sur son poste dans un bureau lumineux"
                width={448}
                height={600}
                className="w-full h-[26rem] sm:h-[32rem] object-cover"
                priority
              />
            </div>

            <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-white border border-mizan-border rounded-2xl px-5 py-4 shadow-xl shadow-mizan-ink/10 max-w-[13rem]">
              <p className="text-xs text-mizan-ink-soft leading-snug">
                <span className="text-mizan-primary font-semibold">✅ Compatible</span>
                <br />
                Pas d&apos;alcool · Pause prière · Vendredi aménagé
              </p>
            </div>

            <div className="hidden sm:block absolute -top-6 -right-4 bg-mizan-primary text-white rounded-2xl px-4 py-3 shadow-xl">
              <p className="font-serif-editorial text-2xl leading-none">96%</p>
              <p className="text-[0.65rem] text-white/70 mt-1 tracking-wide uppercase">
                de compatibilité
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="fonctionnement" className="border-y border-mizan-border/70 bg-white">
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
                  <span className="font-serif-editorial text-mizan-gold text-sm">{f.n}</span>
                  <h3 className="font-semibold text-mizan-ink mt-2 mb-2">{f.titre}</h3>
                  <p className="text-sm text-mizan-ink-soft leading-relaxed">{f.texte}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section id="criteres" className="max-w-6xl mx-auto px-6 py-24">
        <RevealOnScroll>
          <span className="text-xs font-medium tracking-wide uppercase text-mizan-gold">
            Critères déclarés
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl mt-3 max-w-xl text-mizan-ink">
            Des métiers, des convictions, un même principe.
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid md:grid-cols-2 gap-8 items-center">
          <RevealOnScroll>
            <div className="relative">
              <div className="rounded-[2rem] overflow-hidden shadow-xl shadow-mizan-ink/10 rotate-[-1.5deg]">
                <Image
                  src="/photos/prayer.png"
                  alt="Pause prière respectée pendant le travail"
                  width={572}
                  height={388}
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="absolute -bottom-5 right-4 rotate-[2deg] rounded-2xl overflow-hidden shadow-xl border-4 border-white w-32 h-32">
                <Image
                  src="/photos/architect-site.png"
                  alt="Architecte sur un chantier"
                  width={448}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="flex flex-wrap gap-2.5">
              <BadgeCompat tone="emerald">Sans alcool</BadgeCompat>
              <BadgeCompat tone="emerald">Sans porc</BadgeCompat>
              <BadgeCompat tone="gold">Halal</BadgeCompat>
              <BadgeCompat tone="gold">Pause prière</BadgeCompat>
              <BadgeCompat tone="outline">Végétarien</BadgeCompat>
              <BadgeCompat tone="outline">Végan</BadgeCompat>
              <BadgeCompat tone="outline">Vendredi aménagé</BadgeCompat>
              <BadgeCompat tone="outline">Horaires flexibles</BadgeCompat>
            </div>
            <p className="mt-6 text-mizan-ink-soft leading-relaxed max-w-md">
              Les badges sont déclaratifs : chaque entreprise renseigne ses
              propres conditions de travail. Ils indiquent une compatibilité,
              jamais une garantie religieuse absolue.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section id="apercu" className="border-y border-mizan-border/70 bg-mizan-primary-tint/40">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <RevealOnScroll>
            <span className="text-xs font-medium tracking-wide uppercase text-mizan-gold">
              La recherche
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl mt-3 max-w-xl text-mizan-ink">
              Filtrez par ce qui compte vraiment pour vous.
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delayMs={120} className="mt-12">
            <SearchMockup />
          </RevealOnScroll>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24">
        <RevealOnScroll>
          <span className="text-xs font-medium tracking-wide uppercase text-mizan-gold">
            Ils utilisent Mizan
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl mt-3 max-w-xl text-mizan-ink">
            Des métiers très différents, un même besoin de clarté.
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid sm:grid-cols-3 gap-6">
          {[
            {
              photo: "/photos/chef-kitchen.png",
              nom: "Sarah",
              role: "Cheffe de partie",
              citation: "Je vois maintenant si un restaurant sert de l'alcool avant même de postuler.",
              badges: ["Sans alcool", "Sans porc"],
            },
            {
              photo: "/photos/surgeon.png",
              nom: "Yasmine",
              role: "Chirurgienne",
              citation: "Mes horaires de garde et mes pauses sont clairs dès l'annonce.",
              badges: ["Pause prière"],
            },
            {
              photo: "/photos/nurses.png",
              nom: "Imane",
              role: "Infirmière",
              citation: "Aucune question sur ma religion — seulement sur ce dont j'ai besoin au travail.",
              badges: ["Horaires flexibles"],
            },
          ].map((t, i) => (
            <RevealOnScroll key={t.nom} delayMs={i * 120}>
              <div className="bg-white border border-mizan-border rounded-[1.75rem] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-48">
                  <Image
                    src={t.photo}
                    alt={`${t.nom}, ${t.role}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm text-mizan-ink leading-relaxed italic">
                    &ldquo;{t.citation}&rdquo;
                  </p>
                  <p className="mt-4 text-sm font-semibold text-mizan-ink">{t.nom}</p>
                  <p className="text-xs text-mizan-ink-soft">{t.role}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {t.badges.map((b) => (
                      <BadgeCompat key={b} tone="outline">
                        {b}
                      </BadgeCompat>
                    ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="bg-mizan-primary text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 mizan-grain opacity-40" />
          <RevealOnScroll className="relative">
            <h2 className="font-serif-editorial text-3xl sm:text-4xl max-w-2xl mx-auto leading-tight">
              Trouvez un emploi compatible avec qui vous êtes.
            </h2>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Link
                href="/inscription"
                className="bg-white text-mizan-primary px-7 py-3.5 rounded-full text-sm font-medium hover:bg-mizan-gold-soft transition"
              >
                Commencer gratuitement
              </Link>
            </div>
          </RevealOnScroll>
        </div>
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
