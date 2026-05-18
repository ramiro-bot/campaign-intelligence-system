"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PageShell } from "@/app/components/page-shell";
import { Report, getReportById } from "@/app/lib/mock-store";

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-slate-700">
        {items.map((item, i) => <li key={`${title}-${i}`}>{item}</li>)}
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

  if (!report) {
    return <PageShell title="Informe no encontrado" subtitle="No se encontró el informe solicitado." />;
  }

  return (
    <PageShell title={report.title} subtitle="Ficha estratégica generada en esta versión con reglas mock locales.">
      <section className="mb-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Resumen ejecutivo</h2>
        <p className="mt-2 text-sm text-slate-700">{report.brief.executiveSummary}</p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <ListBlock title="Hallazgos principales" items={report.brief.keyFindings} />
        <ListBlock title="Riesgos" items={report.brief.risks} />
        <ListBlock title="Oportunidades" items={report.brief.opportunities} />
        <ListBlock title="Recomendaciones" items={report.brief.recommendations} />
      </div>
      <section className="mt-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Preguntas críticas</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-slate-700">
          {report.brief.criticalQuestions.map((item, i) => <li key={`q-${i}`}>{item}</li>)}
        </ul>
      </section>
    </PageShell>
  );
}
