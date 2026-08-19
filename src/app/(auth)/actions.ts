"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function inscription(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const accountType = formData.get("account_type") as string; // "candidat" | "entreprise"
  const fullName = formData.get("full_name") as string;
  const companyName = formData.get("company_name") as string;

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        account_type: accountType,
        full_name: fullName || null,
        company_name: companyName || null,
      },
    },
  });

  if (error) {
    redirect(`/inscription?erreur=${encodeURIComponent(error.message)}`);
  }

  redirect("/redirection");
}

export async function connexion(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(`/connexion?erreur=${encodeURIComponent(error.message)}`);
  }

  redirect("/redirection");
}

export async function deconnexion() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
