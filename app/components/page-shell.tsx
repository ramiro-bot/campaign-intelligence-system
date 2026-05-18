import { Nav } from "./nav";

export function PageShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-8">
      <Nav />
      <header className="mb-6 rounded-xl bg-white p-5 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </header>
      {children}
    </main>
  );
}
