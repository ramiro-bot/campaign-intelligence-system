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
    <PageShell title="Portafolio de campañas" subtitle="Vista ejecutiva para seguimiento de iniciativas y presión reputacional.">
      <div className="space-y-4">
        {campaigns.length === 0 && (
          <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
            Aún no hay campañas. Crea la primera desde "Nueva campaña".
          </p>
        )}
        {campaigns.map((campaign) => {
          const linkedReports = reports.filter((report) => report.campaignId === campaign.id);
          return (
            <article key={campaign.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{campaign.name}</h2>
                  <p className="text-sm text-slate-400">Cliente: {campaign.client}</p>
                </div>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                  {linkedReports.length} informe(s)
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-300">{campaign.objective}</p>
              <div className="mt-4 flex gap-4 text-sm">
                <Link href="/reports/new" className="text-cyan-300 hover:text-cyan-200">Cargar nuevo informe</Link>
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
