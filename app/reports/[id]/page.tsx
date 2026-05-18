"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { PageShell } from "@/app/components/page-shell";
import { Report, getReportById } from "@/app/lib/mock-store";

function ListBlock({ title, items, critical }: { title: string; items: string[]; critical?: boolean }) {
  return (
    <section className={`rounded-xl border p-5 ${critical ? "border-red-500/40 bg-red-500/10" : "border-white/10 bg-white/[0.03]"}`}>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-slate-200">
        {items.map((item, i) => (
          <li key={`${title}-${i}`}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function ReportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    setReport(getReportById(id) ?? null);
  }, [id]);

  const critical = useMemo(
    () => report?.brief.risks.some((risk) => /crisis|boicot|legal|ataque/i.test(risk)) ?? false,
    [report]
  );

  if (!report) {
    return <PageShell title="Informe no encontrado" subtitle="No se encontró el informe solicitado." />;
  }

  return (
    <PageShell
      title={report.title}
      subtitle="Vista tipo war room con foco en alertas, riesgos y recomendaciones accionables."
      metrics={[
        { label: "Estado", value: critical ? "Crítico" : "Estable", tone: critical ? "critical" : "default" },
        { label: "Riesgos", value: String(report.brief.risks.length) },
        { label: "Oportunidades", value: String(report.brief.opportunities.length) },
        { label: "Preguntas", value: String(report.brief.criticalQuestions.length) }
      ]}
    >
      <section className="mb-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="font-semibold">Resumen ejecutivo</h2>
        <p className="mt-2 text-sm text-slate-200">{report.brief.executiveSummary}</p>
      </section>

      {critical && (
        <section className="mb-4 rounded-xl border border-red-500/50 bg-red-500/15 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-300">Alerta crítica prioritaria</p>
          <p className="mt-1 text-sm text-red-100">Se detectaron señales de alto impacto reputacional. Priorizar comité de respuesta.</p>
        </section>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <ListBlock title="Hallazgos principales" items={report.brief.keyFindings} />
        <ListBlock title="Riesgos" items={report.brief.risks} critical={critical} />
        <ListBlock title="Oportunidades" items={report.brief.opportunities} />
        <ListBlock title="Recomendaciones" items={report.brief.recommendations} />
      </div>
      <section className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="font-semibold">Preguntas críticas</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-slate-200">
          {report.brief.criticalQuestions.map((item, i) => (
            <li key={`q-${i}`}>{item}</li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
