import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mizan — Emplois compatibles avec vos convictions",
  description:
    "Trouvez un emploi compatible avec vos convictions et vos contraintes professionnelles.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
