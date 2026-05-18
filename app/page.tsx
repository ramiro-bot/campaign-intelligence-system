import { DataModelTable } from "./components/data-model-table";
import { SectionCard } from "./components/section-card";

const pipeline = [
  "Subida de PDF en dashboard interno",
  "Extracción de texto y persistencia",
  "Análisis con OpenAI API",
  "Generación de ficha estratégica",
  "Visualización de resultados"
];

const strategicSections = [
  "Resumen ejecutivo",
  "Hallazgos principales",
  "Riesgos reputacionales",
  "Oportunidades narrativas",
  "Recomendaciones de comunicación",
  "Preguntas críticas"
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-6 py-8">
      <header className="rounded-2xl bg-gradient-to-r from-brand-900 to-brand-700 p-6 text-white">
        <p className="text-xs uppercase tracking-wider text-blue-100">Internal MVP</p>
        <h1 className="mt-2 text-2xl font-bold">Campaign Intelligence System</h1>
        <p className="mt-2 max-w-3xl text-sm text-blue-100">
          Arquitectura base para cargar informes de campaña, extraer texto, analizarlo y
          publicar una ficha estratégica accionable.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <SectionCard
          title="Pipeline funcional (MVP)"
          description="Flujo priorizado para la primera versión sin automatizaciones avanzadas."
        >
          <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
            {pipeline.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </SectionCard>

        <SectionCard
          title="Ficha estratégica esperada"
          description="Formato de salida estándar que producirá el sistema tras el análisis."
        >
          <ul className="grid gap-2 text-sm text-slate-700">
            {strategicSections.map((item) => (
              <li key={item} className="rounded-lg border border-slate-200 px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </SectionCard>
      </section>

      <SectionCard
        title="Modelo de datos inicial"
        description="Esquema conceptual para Supabase/PostgreSQL para soportar la primera entrega."
      >
        <DataModelTable />
      </SectionCard>

      <SectionCard
        title="Interfaz base"
        description="Vista inicial del dashboard con zonas de carga y seguimiento de análisis."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
            <h3 className="font-medium">Carga de informes</h3>
            <p className="mt-1 text-xs text-slate-600">Componente de upload PDF (placeholder).</p>
          </div>
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
            <h3 className="font-medium">Estado de procesamiento</h3>
            <p className="mt-1 text-xs text-slate-600">Lista de documentos y estado: uploaded/extracted/analyzed.</p>
          </div>
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
            <h3 className="font-medium">Resultado estratégico</h3>
            <p className="mt-1 text-xs text-slate-600">Panel para mostrar la ficha generada por documento.</p>
          </div>
        </div>
      </SectionCard>
    </main>
  );
}
