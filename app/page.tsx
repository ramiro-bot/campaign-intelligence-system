import Link from "next/link";
import { PageShell } from "./components/page-shell";

export default function HomePage() {
  return (
    <PageShell
      title="Campaign Intelligence System"
      subtitle="Versión funcional inicial con campañas e informes en almacenamiento local."
    >
      <section className="grid gap-4 md:grid-cols-3">
        <Link href="/campaigns/new" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-500">
          <h2 className="font-semibold">Registrar campaña</h2>
          <p className="mt-1 text-sm text-slate-600">Crear una nueva campaña con cliente y objetivo.</p>
        </Link>
        <Link href="/campaigns" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-500">
          <h2 className="font-semibold">Listar campañas</h2>
          <p className="mt-1 text-sm text-slate-600">Ver campañas registradas y su actividad reciente.</p>
        </Link>
        <Link href="/reports/new" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-500">
          <h2 className="font-semibold">Cargar informe manual</h2>
          <p className="mt-1 text-sm text-slate-600">Pegar texto del informe y asociarlo a una campaña.</p>
        </Link>
      </section>
    </PageShell>
  );
}
