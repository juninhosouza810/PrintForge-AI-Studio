import Link from "next/link";
import { TOOLS_REGISTRY } from "@/lib/tools/registry";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="flex flex-col gap-4 border-b border-slate-800 pb-8 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-block rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">
            PrintForge AI • Next.js + Cloudflare R2 + Vercel
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
            Estúdio 3D com IA pronto para produção
          </h1>
          <p className="mt-2 text-slate-400">
            20 ferramentas modulares, exportação STL/3MF no navegador e upload direto para Cloudflare R2.
          </p>
        </div>
        <Link
          href="/studio"
          className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Abrir Estúdio 3D
        </Link>
      </header>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLS_REGISTRY.map((tool) => (
          <div key={tool.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white">{tool.name}</h2>
              {tool.ready3D && (
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  3D
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-slate-400">{tool.description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
