"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/app/components/page-shell";
import { saveCampaign } from "@/app/lib/mock-store";

export default function NewCampaignPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [objective, setObjective] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !client || !objective) return;
    saveCampaign({ name, client, objective });
    router.push("/campaigns");
  };

  return (
    <PageShell title="Registrar campaña" subtitle="Alta rápida de campañas para asociar informes.">
      <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Nombre de campaña</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Cliente</span>
          <input value={client} onChange={(e) => setClient(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Objetivo estratégico</span>
          <textarea value={objective} onChange={(e) => setObjective(e.target.value)} className="h-28 w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <button className="rounded-lg bg-brand-700 px-4 py-2 text-white">Guardar campaña</button>
      </form>
    </PageShell>
  );
}
