import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useState } from "react";
import type { FC } from "react";

interface InfoPageProps {
  title: string;
  subtitle: string;
  items: string[];
}

export const InfoPage: FC<InfoPageProps> = ({ title, subtitle, items }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-stone-100">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <main className="relative">
        <Sidebar sidebarOpen={sidebarOpen} />
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10">
          <div className="rounded-lg bg-slate-900 p-8 text-white shadow">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
              Ferreteria Mayorista Pro
            </p>
            <h1 className="mt-2 text-4xl font-bold">{title}</h1>
            <p className="mt-3 max-w-3xl text-lg text-slate-200">{subtitle}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <article key={item} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
                <div className="mb-3 h-2 w-16 rounded-full bg-amber-500" />
                <p className="text-slate-700">{item}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
