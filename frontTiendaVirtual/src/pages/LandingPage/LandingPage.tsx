import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useState } from "react";
import { Link } from "react-router-dom";

const highlights = [
  {
    title: "Catálogo de productos",
    text: "Herramientas, construcción, electricidad, plomería, EPIs y consumibles organizados para compras profesionales.",
  },
  {
    title: "Proveedores",
    text: "Fabricantes y distribuidores pueden publicar stock mayorista y mantener su catálogo actualizado.",
  },
  {
    title: "Comparación",
    text: "Los negocios comparan referencias por categoría, disponibilidad, proveedor y condiciones comerciales.",
  },
  {
    title: "Compras al por mayor",
    text: "Pedidos preparados para cajas cerradas, pallets, lotes de obra y reposición recurrente.",
  },
];

const LandingPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-100">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <main className="relative">
        <Sidebar sidebarOpen={sidebarOpen} />

        <section className="bg-slate-950 text-white">
          <div className="mx-auto grid min-h-[560px] max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
                Plataforma mayorista para ferreterías
              </p>
              <h1 className="mt-4 max-w-4xl text-5xl font-black leading-tight lg:text-6xl">
                Compra, compara y distribuye suministro ferretero con visión B2B.
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-slate-200">
                FerreMayorista conecta comercios, obras, talleres y proveedores en un catálogo profesional: el stock se descubre en público y los precios se reservan para negocios registrados.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/catalogo"
                  className="rounded-md bg-amber-500 px-6 py-3 text-center font-bold text-slate-950 transition hover:bg-amber-400"
                >
                  Ver catálogo
                </Link>
                <Link
                  to="/sobre-plataforma"
                  className="rounded-md border border-slate-500 px-6 py-3 text-center font-bold text-white transition hover:border-amber-300 hover:text-amber-200"
                >
                  Sobre la plataforma
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-slate-700 bg-slate-900 p-6 shadow-2xl">
              <div className="grid gap-4">
                <div className="rounded-md bg-white p-4 text-slate-950">
                  <p className="text-sm font-semibold uppercase text-amber-700">Catálogo abierto</p>
                  <p className="mt-2 text-3xl font-black">25+ líneas activas</p>
                  <p className="text-sm text-slate-600">herramientas, materiales, fijaciones y suministros</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-md bg-white/10 p-4">
                    <p className="text-2xl font-black text-amber-300">B2B</p>
                    <p className="text-sm text-slate-300">clientes profesionales</p>
                  </div>
                  <div className="rounded-md bg-white/10 p-4">
                    <p className="text-2xl font-black text-amber-300">Pallet</p>
                    <p className="text-sm text-slate-300">compras por volumen</p>
                  </div>
                </div>
                <div className="rounded-md border border-amber-400/40 bg-amber-400/10 p-4">
                  <p className="font-bold text-amber-200">Precios bajo acceso profesional</p>
                  <p className="mt-1 text-sm text-slate-300">
                    El visitante explora el catálogo; el usuario registrado ve precios y puede generar pedidos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-wide text-amber-700">Áreas clave</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">
              Todo el ciclo mayorista en una sola plataforma.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <article key={item.title} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
                <div className="mb-4 h-2 w-16 rounded-full bg-amber-500" />
                <h3 className="text-lg font-black text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-amber-700">Beneficios para negocios</p>
              <h2 className="mt-2 text-3xl font-black text-slate-950">
                Menos llamadas sueltas, más información comparable.
              </h2>
            </div>
            <div className="grid gap-3">
              {[
                "Acceso público al catálogo para descubrir productos antes de registrarse.",
                "Precios reservados para usuarios identificados y compradores profesionales.",
                "Paneles diferenciados para clientes, proveedores y administradores.",
              ].map((benefit) => (
                <div key={benefit} className="rounded-md bg-stone-100 p-4 font-semibold text-slate-800">
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
