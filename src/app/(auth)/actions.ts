"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

function traduireErreur(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("already registered") || m.includes("already exists")) {
    return "Cette adresse e-mail est déjà utilisée.";
  }
  if (m.includes("invalid login credentials")) {
    return "E-mail ou mot de passe incorrect.";
  }
  if (m.includes("email not confirmed")) {
    return "Veuillez confirmer votre adresse e-mail avant de vous connecter.";
  }
  if (m.includes("password should be at least")) {
    return "Le mot de passe doit contenir au moins 8 caractères.";
  }
  if (m.includes("unable to validate email") || m.includes("invalid email")) {
    return "Adresse e-mail invalide.";
  }
  if (m.includes("rate limit")) {
    return "Trop de tentatives. Veuillez réessayer dans quelques minutes.";
  }
  return "Une erreur est survenue. Veuillez réessayer.";
}

export async function inscription(formData: FormData) {
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;
  const confirmation = formData.get("password_confirmation") as string;
  const accountType = formData.get("account_type") as string; // "candidat" | "entreprise"
  const firstName = (formData.get("first_name") as string)?.trim();
  const lastName = (formData.get("last_name") as string)?.trim();
  const companyName = (formData.get("company_name") as string)?.trim();

  const params = new URLSearchParams({ type: accountType });

  if (accountType === "candidat" && (!firstName || !lastName)) {
    params.set("erreur", "Merci de renseigner votre prénom et votre nom.");
    redirect(`/inscription?${params.toString()}`);
  }
  if (accountType === "entreprise" && !companyName) {
    params.set("erreur", "Merci de renseigner le nom de l'entreprise.");
    redirect(`/inscription?${params.toString()}`);
  }
  if (!email) {
    params.set("erreur", "Merci de renseigner une adresse e-mail.");
    redirect(`/inscription?${params.toString()}`);
  }
  if (!password || password.length < 8) {
    params.set("erreur", "Le mot de passe doit contenir au moins 8 caractères.");
    redirect(`/inscription?${params.toString()}`);
  }
  if (password !== confirmation) {
    params.set("erreur", "Les mots de passe ne correspondent pas.");
    redirect(`/inscription?${params.toString()}`);
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        account_type: accountType,
        first_name: accountType === "candidat" ? firstName : null,
        last_name: accountType === "candidat" ? lastName : null,
        company_name: accountType === "entreprise" ? companyName : null,
      },
    },
  });

  if (error) {
    params.set("erreur", traduireErreur(error.message));
    redirect(`/inscription?${params.toString()}`);
  }

  // Si la confirmation par e-mail est activée sur le projet Supabase,
  // aucune session n'est créée tant que le lien n'est pas cliqué.
  if (!data.session) {
    redirect("/inscription/verifiez-vos-emails");
  }

  redirect("/redirection");
}

export async function connexion(formData: FormData) {
  const email = (formData.get("email") as string)?.trim();
  const password = formData.get("password") as string;

  if (!email || !password) {
    redirect(
      `/connexion?erreur=${encodeURIComponent("Merci de renseigner votre e-mail et votre mot de passe.")}`
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(`/connexion?erreur=${encodeURIComponent(traduireErreur(error.message))}`);
  }

  redirect("/redirection");
}

export async function deconnexion() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function demanderReinitialisationMotDePasse(formData: FormData) {
  const email = (formData.get("email") as string)?.trim();

  if (!email) {
    redirect(
      `/mot-de-passe-oublie?erreur=${encodeURIComponent("Merci de renseigner votre adresse e-mail.")}`
    );
  }

  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=/reinitialiser-mot-de-passe`,
  });

  // Toujours afficher un succès, même si l'email n'existe pas (anti-énumération)
  if (error && !error.message.toLowerCase().includes("rate limit")) {
    redirect("/mot-de-passe-oublie?succes=1");
  }
  if (error) {
    redirect(`/mot-de-passe-oublie?erreur=${encodeURIComponent(traduireErreur(error.message))}`);
  }

  redirect("/mot-de-passe-oublie?succes=1");
}
