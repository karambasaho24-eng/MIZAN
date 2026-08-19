import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function RedirectionPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion");

  const { data: profile } = await supabase
    .from("profiles")
    .select("account_type")
    .eq("id", user.id)
    .single();

  if (profile?.account_type === "entreprise") {
    redirect("/entreprise/tableau-de-bord");
  }
  redirect("/candidat/tableau-de-bord");
}
