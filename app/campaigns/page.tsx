"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageShell } from "@/app/components/page-shell";
import { Campaign, getCampaigns, getReports } from "@/app/lib/mock-store";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  useEffect(() => {
    setCampaigns(getCampaigns());
  }, []);

  const reports = getReports();

  return (
    <PageShell title="Campañas" subtitle="Listado de campañas registradas y volumen de informes asociados.">
      <div className="space-y-3">
        {campaigns.length === 0 && <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">Aún no hay campañas. Crea la primera desde "Nueva campaña".</p>}
        {campaigns.map((campaign) => {
          const total = reports.filter((report) => report.campaignId === campaign.id).length;
          return (
            <article key={campaign.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="font-semibold">{campaign.name}</h2>
              <p className="text-sm text-slate-600">Cliente: {campaign.client}</p>
              <p className="mt-2 text-sm">{campaign.objective}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="rounded-full bg-slate-100 px-3 py-1">{total} informe(s)</span>
                <Link href="/reports/new" className="text-brand-700 underline">Cargar informe</Link>
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
