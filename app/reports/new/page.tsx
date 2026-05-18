"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/app/components/page-shell";
import { Campaign, getCampaigns, saveReport } from "@/app/lib/mock-store";

export default function NewReportPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [campaignId, setCampaignId] = useState("");
  const [title, setTitle] = useState("");
  const [rawText, setRawText] = useState("");

  useEffect(() => {
    const c = getCampaigns();
    setCampaigns(c);
    if (c[0]) setCampaignId(c[0].id);
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!campaignId || !title || !rawText) return;
    const report = saveReport({ campaignId, title, rawText });
    router.push(`/reports/${report.id}`);
  };

  return (
    <PageShell title="Subir informe manual" subtitle="Pega el informe como texto y asócialo a una campaña.">
      <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Campaña asociada</span>
          <select value={campaignId} onChange={(e) => setCampaignId(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2">
            {campaigns.map((campaign) => (
              <option key={campaign.id} value={campaign.id}>{campaign.name}</option>
            ))}
          </select>
          {campaigns.length === 0 && <p className="mt-1 text-xs text-amber-700">Primero debes crear una campaña.</p>}
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Título del informe</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Contenido del informe</span>
          <textarea value={rawText} onChange={(e) => setRawText(e.target.value)} className="h-64 w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Pega aquí el texto del informe..." />
        </label>
        <button disabled={campaigns.length === 0} className="rounded-lg bg-brand-700 px-4 py-2 text-white disabled:bg-slate-300">Guardar informe</button>
      </form>
    </PageShell>
  );
}
