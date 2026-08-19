import { createClient } from "@/lib/supabase/server";
import { deconnexion } from "../../(auth)/actions";
import { redirect } from "next/navigation";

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
    <main className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-semibold text-emerald-900">Mizan</span>
          <form action={deconnexion}>
            <button className="text-sm text-stone-500 hover:text-stone-800">
              Déconnexion
            </button>
          </form>
        </div>
      </header>
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-semibold text-stone-900">
          Bonjour {profile?.company_name || ""} 👋
        </h1>
        <p className="text-stone-500 mt-1">
          Espace entreprise — compte : {profile?.account_type}
        </p>
      </div>
    </main>
  );
}
