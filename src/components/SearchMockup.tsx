import { BadgeCompat } from "./BadgeCompat";

const filtres = [
  { label: "Sans alcool", actif: true },
  { label: "Sans porc en cuisine", actif: true },
  { label: "Pause prière possible", actif: true },
  { label: "Vendredi aménagé", actif: false },
  { label: "Repas végétariens", actif: false },
];

const offres = [
  {
    poste: "Infirmière en service de nuit",
    entreprise: "Clinique Saint-Ambroise",
    lieu: "Lyon 3e · CDI",
    score: 96,
    badges: ["Pause prière", "Horaires aménagés"],
  },
  {
    poste: "Chef de partie — cuisine végétale",
    entreprise: "Maison Verdure",
    lieu: "Paris 11e · CDI",
    score: 92,
    badges: ["Sans alcool", "Sans porc"],
  },
  {
    poste: "Développeuse front-end",
    entreprise: "Atelier Kairos",
    lieu: "Télétravail · CDI",
    score: 88,
    badges: ["Vendredi partiel", "Espace calme"],
  },
];

export function SearchMockup() {
  return (
    <div className="rounded-[2rem] border border-mizan-border bg-white p-4 sm:p-6 shadow-xl shadow-mizan-ink/5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[180px] flex-1 items-center gap-2 rounded-full border border-mizan-border bg-mizan-paper px-4 py-2.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 opacity-50" aria-hidden>
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
          <span className="text-sm text-mizan-ink-soft">Métier, mot-clé…</span>
        </div>
        <div className="rounded-full border border-mizan-border bg-mizan-paper px-4 py-2.5 text-sm text-mizan-ink-soft">
          Lyon · 25 km
        </div>
        <button
          type="button"
          className="rounded-full bg-mizan-primary px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
        >
          Rechercher
        </button>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[12rem_1fr]">
        <aside className="rounded-2xl border border-mizan-border bg-mizan-paper/60 p-4">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-mizan-ink-soft uppercase">
            Compatibilité
          </h3>
          <ul className="mt-3 space-y-2.5">
            {filtres.map((f) => (
              <li key={f.label} className="flex items-center gap-2.5 text-sm">
                <span
                  aria-hidden
                  className={`flex h-4 w-4 items-center justify-center rounded-[5px] border ${
                    f.actif ? "border-mizan-primary bg-mizan-primary" : "border-mizan-border bg-white"
                  }`}
                >
                  {f.actif && (
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-white">
                      <path
                        d="M2 6.5 4.8 9 10 3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
                <span className={f.actif ? "text-mizan-ink" : "text-mizan-ink-soft"}>
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
        </aside>

        <ul className="space-y-3">
          {offres.map((o) => (
            <li
              key={o.poste}
              className="group rounded-2xl border border-mizan-border bg-mizan-paper/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-mizan-primary/30 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-serif-editorial text-lg leading-snug text-mizan-ink">
                    {o.poste}
                  </p>
                  <p className="mt-0.5 text-sm text-mizan-ink-soft">
                    {o.entreprise} · {o.lieu}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="font-serif-editorial text-xl text-mizan-primary">
                    {o.score}%
                  </span>
                  <p className="text-[0.65rem] tracking-wide text-mizan-ink-soft uppercase">
                    compatible
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {o.badges.map((b) => (
                  <BadgeCompat key={b} tone="gold">
                    {b}
                  </BadgeCompat>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
