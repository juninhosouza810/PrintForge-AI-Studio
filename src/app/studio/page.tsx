"use client";

import { useState } from "react";
import Link from "next/link";
import { TOOLS_REGISTRY } from "@/lib/tools/registry";

export default function StudioPage() {
  const [selectedTool, setSelectedTool] = useState("chaveiros");
  const [prompt, setPrompt] = useState("");
  const [aiReply, setAiReply] = useState("Digite um pedido para a IA configurar a peça.");
  const [params, setParams] = useState({
    toolId: "chaveiros",
    text: "BRUNA",
    widthMm: 70,
    heightMm: 22,
    thicknessMm: 4,
    primaryColor: "#ec4899",
    secondaryColor: "#ffffff",
  });

  async function handleAskAI(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setAiReply("Processando...");
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, currentParams: params }),
    });
    const data = await res.json();
    if (data.message) setAiReply(data.message);
    if (data.params) setParams((prev) => ({ ...prev, ...data.params }));
    if (data.toolId) setSelectedTool(data.toolId);
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      <header className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
        <Link href="/" className="text-lg font-bold text-cyan-400">
          PrintForge AI
        </Link>
        <span className="text-xs text-slate-400">Ferramenta ativa: {selectedTool}</span>
      </header>

      <main className="grid gap-6 p-6 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-sm font-semibold text-white">Assistente IA</h2>
            <form onSubmit={handleAskAI} className="mt-3 space-y-2">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                placeholder="Ex: Chaveiro rosa e branco com o nome Lucas, 7cm"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-xs text-white outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-cyan-500 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
              >
                Montar com IA
              </button>
            </form>
            <p className="mt-3 text-xs text-slate-300">{aiReply}</p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-sm font-semibold text-white">Ferramentas (20)</h2>
            <div className="mt-3 max-h-80 space-y-1 overflow-y-auto pr-1">
              {TOOLS_REGISTRY.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTool(t.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs transition ${
                    selectedTool === t.id
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                      : "hover:bg-slate-800 text-slate-300"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-6 rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center justify-center min-h-[420px]">
          <div className="text-center">
            <p className="text-sm font-semibold text-cyan-300">Viewport 3D Paramétrico</p>
            <p className="mt-2 text-xs text-slate-400">
              Conecte o componente Three.js (`src/lib/exporters/stl.ts`) para visualizar e baixar o STL binário.
            </p>
            <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-4 text-left text-xs text-slate-300">
              <pre>{JSON.stringify(params, null, 2)}</pre>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
          <h2 className="text-sm font-semibold text-white">Parâmetros</h2>
          <label className="block text-xs text-slate-400">
            Texto
            <input
              value={params.text}
              onChange={(e) => setParams({ ...params, text: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </label>
          <label className="block text-xs text-slate-400">
            Largura (mm)
            <input
              type="number"
              value={params.widthMm}
              onChange={(e) => setParams({ ...params, widthMm: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </label>
          <label className="block text-xs text-slate-400">
            Espessura (mm)
            <input
              type="number"
              value={params.thicknessMm}
              onChange={(e) => setParams({ ...params, thicknessMm: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </label>
        </aside>
      </main>
    </div>
  );
}
