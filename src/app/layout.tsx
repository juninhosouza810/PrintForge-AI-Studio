import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrintForge AI — Estúdio 3D Paramétrico",
  description: "Ferramentas para impressão 3D assistidas por IA no navegador.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
