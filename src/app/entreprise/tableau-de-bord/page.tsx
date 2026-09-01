import { createClient } from "@/lib/supabase/server";
import { deconnexion } from "../../(auth)/actions";
import { redirect } from "next/navigation";
import { LogoMizan } from "@/components/LogoMizan";

export default async function TableauDeBordEntreprise() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/connexion");

  const { data: profile } = await supabase
    .from("profiles")
    .select("company_name, account_type")
    .eq("id", user.id)
    .single();

  return (
    <main className="min-h-screen bg-mizan-paper">
      <header className="border-b border-mizan-border/70 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="flex items-center gap-2 text-mizan-primary">
            <LogoMizan className="h-6 w-6" />
            <span className="font-serif-editorial text-lg tracking-tight">Mizan</span>
          </span>
          <form action={deconnexion}>
            <button className="text-sm text-mizan-ink-soft hover:text-mizan-ink transition">
              Déconnexion
            </button>
          </form>
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="font-serif-editorial text-3xl text-mizan-ink">
          Bonjour {profile?.company_name || ""} 👋
        </h1>
        <p className="text-mizan-ink-soft mt-1">
          Espace entreprise — compte : {profile?.account_type}
        </p>
      </div>
    </main>
  );
}
