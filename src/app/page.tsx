import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <span className="text-xl font-semibold tracking-tight text-emerald-900">
            Mizan
          </span>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/connexion" className="text-stone-600 hover:text-stone-900">
              Connexion
            </Link>
            <Link
              href="/inscription"
              className="bg-emerald-900 text-white px-4 py-2 rounded-lg hover:bg-emerald-800 transition"
            >
              Créer un compte
            </Link>
          </nav>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 leading-tight">
          Trouvez un emploi compatible
          <br />
          avec vos convictions et vos contraintes.
        </h1>
        <p className="mt-6 text-lg text-stone-500 max-w-2xl mx-auto">
          Mizan vous permet de définir vos critères professionnels et de
          découvrir les postes qui les respectent — avant même de postuler.
        </p>
        <div className="mt-10 flex items-center justify-center gap-3">
          <Link
            href="/inscription?type=candidat"
            className="bg-emerald-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-emerald-800 transition"
          >
            Je cherche un emploi
          </Link>
          <Link
            href="/inscription?type=entreprise"
            className="bg-white border border-stone-300 text-stone-800 px-6 py-3 rounded-lg text-sm font-medium hover:border-stone-400 transition"
          >
            Je recrute
          </Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid sm:grid-cols-3 gap-6">
        {[
          {
            titre: "Vos critères, vos règles",
            texte:
              "Renseignez vos préférences professionnelles : ce que vous acceptez, ce que vous refusez.",
          },
          {
            titre: "Transparence avant candidature",
            texte:
              "Consultez les caractéristiques réelles d'un poste avant de postuler.",
          },
          {
            titre: "CV professionnel",
            texte:
              "Créez un CV clair et séparé de vos préférences personnelles.",
          },
        ].map((f) => (
          <div
            key={f.titre}
            className="bg-white border border-stone-200 rounded-2xl p-6"
          >
            <h3 className="font-semibold text-stone-900 mb-2">{f.titre}</h3>
            <p className="text-sm text-stone-500">{f.texte}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
