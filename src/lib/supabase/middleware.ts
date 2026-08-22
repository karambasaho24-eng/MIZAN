import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const CANDIDAT_PREFIX = "/candidat";
const ENTREPRISE_PREFIX = "/entreprise";
const AUTH_PREFIXES = ["/connexion", "/inscription"];
// Accessible même pour un utilisateur en session de récupération de mot de passe
const RESET_PREFIX = "/reinitialiser-mot-de-passe";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isAuthPage = AUTH_PREFIXES.some((p) => path.startsWith(p));

  // Non connecté -> pages protégées interdites
  if (!user && (path.startsWith(CANDIDAT_PREFIX) || path.startsWith(ENTREPRISE_PREFIX))) {
    const url = request.nextUrl.clone();
    url.pathname = "/connexion";
    return NextResponse.redirect(url);
  }

  // Connecté -> vérifier le type de compte pour les zones protégées
  if (user && (path.startsWith(CANDIDAT_PREFIX) || path.startsWith(ENTREPRISE_PREFIX))) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("account_type")
      .eq("id", user.id)
      .single();

    const isCandidatArea = path.startsWith(CANDIDAT_PREFIX);
    const isEntrepriseArea = path.startsWith(ENTREPRISE_PREFIX);

    if (isCandidatArea && profile?.account_type !== "candidat") {
      const url = request.nextUrl.clone();
      url.pathname = "/entreprise/tableau-de-bord";
      return NextResponse.redirect(url);
    }
    if (isEntrepriseArea && profile?.account_type !== "entreprise") {
      const url = request.nextUrl.clone();
      url.pathname = "/candidat/tableau-de-bord";
      return NextResponse.redirect(url);
    }
  }

  // Connecté -> pas besoin de revoir les pages de connexion/inscription
  if (user && isAuthPage && !path.startsWith(RESET_PREFIX)) {
    const url = request.nextUrl.clone();
    url.pathname = "/redirection";
    return NextResponse.redirect(url);
  }

  return response;
}
