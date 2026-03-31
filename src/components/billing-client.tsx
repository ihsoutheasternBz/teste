"use client";

import { useState } from "react";
import { Shield } from "lucide-react";

interface BillingClientProps {
  isPro: boolean;
  plans: {
    FREE: { name: string; price: number; projectLimit: number; taskLimit: number };
    PRO: { name: string; price: number; projectLimit: number; taskLimit: number; stripePriceId?: string };
  };
}

export default function BillingClient({ isPro, plans }: BillingClientProps) {
  const [loading, setLoading] = useState(false);

  async function handleUpgrade() {
    setLoading(true);
    const res = await fetch("/api/billing/checkout", { method: "POST" });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    setLoading(false);
  }

  async function handleManage() {
    setLoading(true);
    const res = await fetch("/api/billing/portal", { method: "POST" });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    setLoading(false);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Free */}
      <div className={`rounded-2xl p-6 border-2 ${!isPro ? "border-indigo-500" : "border-gray-100"} bg-white`}>
        <h3 className="text-lg font-bold text-gray-900">{plans.FREE.name}</h3>
        <p className="text-3xl font-extrabold text-gray-900 mt-2">
          R$ 0<span className="text-base font-normal text-gray-400">/mês</span>
        </p>
        <ul className="mt-4 space-y-2 text-sm text-gray-600">
          <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-green-500" /> {plans.FREE.projectLimit} projetos</li>
          <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-green-500" /> {plans.FREE.taskLimit} tarefas por projeto</li>
          <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-green-500" /> Dashboard básico</li>
        </ul>
        {!isPro && (
          <div className="mt-6 text-center text-sm font-medium text-indigo-600">Plano atual</div>
        )}
      </div>

      {/* Pro */}
      <div className={`rounded-2xl p-6 border-2 ${isPro ? "border-indigo-500" : "border-gray-100"} bg-indigo-600`}>
        <h3 className="text-lg font-bold text-white">{plans.PRO.name}</h3>
        <p className="text-3xl font-extrabold text-white mt-2">
          R$ 39<span className="text-base font-normal text-indigo-200">/mês</span>
        </p>
        <ul className="mt-4 space-y-2 text-sm text-indigo-100">
          <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Projetos ilimitados</li>
          <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Tarefas ilimitadas</li>
          <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Relatórios avançados</li>
          <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Suporte prioritário</li>
        </ul>
        {isPro ? (
          <button
            onClick={handleManage}
            disabled={loading}
            className="mt-6 w-full bg-white text-indigo-600 py-2.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors disabled:opacity-50"
          >
            {loading ? "Carregando..." : "Gerenciar assinatura"}
          </button>
        ) : (
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="mt-6 w-full bg-white text-indigo-600 py-2.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors disabled:opacity-50"
          >
            {loading ? "Carregando..." : "Assinar Pro"}
          </button>
        )}
      </div>
    </div>
  );
}
