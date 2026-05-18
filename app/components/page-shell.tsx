import Link from "next/link";
import { ReactNode } from "react";

const menu = [
  { href: "/", label: "War Room" },
  { href: "/campaigns", label: "Campañas" },
  { href: "/campaigns/new", label: "Nueva campaña" },
  { href: "/reports/new", label: "Nuevo informe" }
];

export function PageShell({
  title,
  subtitle,
  children,
  metrics
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  metrics?: { label: string; value: string; tone?: "default" | "critical" }[];
}) {
  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-100">
      <div className="mx-auto grid min-h-screen w-full max-w-[1500px] grid-cols-1 lg:grid-cols-[240px_1fr]">
        <aside className="border-r border-white/10 bg-[#0d1117] p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Campaign Intel</p>
          <h1 className="mt-2 text-lg font-semibold">Strategic Platform</h1>
          <nav className="mt-8 space-y-2">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg border border-transparent px-3 py-2 text-sm text-slate-300 transition hover:border-white/10 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="p-6 lg:p-8">
          <header className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Executive View</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
          </header>

          {metrics && metrics.length > 0 && (
            <section className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric) => (
                <article
                  key={metric.label}
                  className={`rounded-xl border p-4 ${
                    metric.tone === "critical"
                      ? "border-red-500/50 bg-red-500/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <p className="text-xs uppercase tracking-widest text-slate-400">{metric.label}</p>
                  <p className="mt-2 text-2xl font-semibold">{metric.value}</p>
                </article>
              ))}
            </section>
          )}

          <section className="mt-6">{children}</section>
        </main>
      </div>
    </div>
  );
}
