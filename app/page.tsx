"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "./components/page-shell";
import { Campaign, Report, getCampaigns, getReports } from "./lib/mock-store";

function trafficLight(criticalCount: number) {
  if (criticalCount >= 3) return { label: "Rojo", cls: "bg-red-500" };
  if (criticalCount >= 1) return { label: "Amarillo", cls: "bg-amber-400" };
  return { label: "Verde", cls: "bg-emerald-400" };
}

export default function HomePage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    setCampaigns(getCampaigns());
    setReports(getReports());
  }, []);

  const riskCards = useMemo(() => {
    return reports.slice(0, 3).map((report) => ({
      title: report.title,
      topRisk: report.brief.risks[0] ?? "Sin riesgos explícitos",
      critical: report.brief.risks.some((r) => /crisis|boicot|legal|ataque/i.test(r))
    }));
  }, [reports]);

  const criticalAlerts = riskCards.filter((r) => r.critical).length;
  const light = trafficLight(criticalAlerts);

  return (
    <PageShell
      title="War Room Estratégico"
      subtitle="Monitoreo ejecutivo de campañas, riesgos reputacionales y señales narrativas clave."
      metrics={[
        { label: "Campañas activas", value: String(campaigns.length) },
        { label: "Informes ingresados", value: String(reports.length) },
        { label: "Alertas críticas", value: String(criticalAlerts), tone: "critical" },
        { label: "Semáforo", value: light.label }
      ]}
    >
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Timeline de informes</h3>
            <Link href="/reports/new" className="text-sm text-cyan-300 hover:text-cyan-200">+ Nuevo informe</Link>
          </div>
          <div className="space-y-3">
            {reports.length === 0 && <p className="text-sm text-slate-400">No hay informes todavía.</p>}
            {reports.map((report) => (
              <Link key={report.id} href={`/reports/${report.id}`} className="block rounded-xl border border-white/10 bg-[#0f141b] p-4 hover:border-cyan-400/40">
                <p className="text-sm text-slate-400">{new Date(report.createdAt).toLocaleString()}</p>
                <p className="mt-1 font-medium">{report.title}</p>
                <p className="mt-1 line-clamp-1 text-sm text-slate-300">{report.brief.executiveSummary}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="text-lg font-semibold">Semáforo estratégico</h3>
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0f141b] p-4">
            <span className={`h-4 w-4 rounded-full ${light.cls}`} />
            <p className="text-sm text-slate-300">
              Estado general: <span className="font-semibold text-white">{light.label}</span>
            </p>
          </div>

          <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-slate-400">Riesgos priorizados</h4>
          <div className="mt-3 space-y-3">
            {riskCards.length === 0 && <p className="text-sm text-slate-400">Crea informes para activar tarjetas de riesgo.</p>}
            {riskCards.map((risk) => (
              <article
                key={risk.title}
                className={`rounded-xl border p-4 ${risk.critical ? "border-red-500/40 bg-red-500/10" : "border-white/10 bg-[#0f141b]"}`}
              >
                <p className="text-sm font-medium">{risk.title}</p>
                <p className="mt-1 text-sm text-slate-300">{risk.topRisk}</p>
                {risk.critical && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-red-300">Alerta crítica</p>}
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
