import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useState } from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "Qué es la plataforma",
    text: "FerreMayorista es un punto de encuentro B2B para consultar catálogos ferreteros, localizar proveedores y preparar compras profesionales por volumen.",
  },
  {
    title: "Por qué fue creada",
    text: "Nace para ordenar un mercado donde muchos negocios siguen comparando precios, stock y condiciones por llamadas, mensajes y hojas sueltas.",
  },
  {
    title: "Cómo ayuda al sector ferretero",
    text: "Da visibilidad al proveedor, reduce fricción al comprador y permite comparar referencias antes de solicitar o cerrar un pedido mayorista.",
  },
];

const AboutPlatformPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-100">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <main className="relative">
        <Sidebar sidebarOpen={sidebarOpen} />

        <section className="bg-slate-950 px-6 py-16 text-white lg:px-10">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
              Sobre la plataforma
            </p>
            <h1 className="mt-3 max-w-4xl text-5xl font-black leading-tight">
              Una infraestructura digital para la compra ferretera profesional.
            </h1>
            <p className="mt-5 max-w-3xl text-lg text-slate-200">
              El objetivo es que ferreterías, distribuidores, talleres y compradores de obra puedan descubrir producto, comparar opciones y acceder a condiciones mayoristas de forma más clara.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-5 px-6 py-12 lg:px-10">
          {sections.map((section) => (
            <article key={section.title} className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-black text-slate-950">{section.title}</h2>
              <p className="mt-3 max-w-4xl leading-7 text-slate-700">{section.text}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-14 lg:px-10">
          <div className="rounded-lg bg-amber-500 p-6 text-slate-950">
            <h2 className="text-2xl font-black">Modelo de acceso</h2>
            <p className="mt-2 max-w-4xl font-medium">
              El catálogo es público para facilitar descubrimiento y comparación. Los precios y acciones de compra quedan reservados para usuarios registrados, protegiendo las condiciones comerciales de cada proveedor.
            </p>
            <Link
              to="/catalogo"
              className="mt-5 inline-block rounded-md bg-slate-950 px-5 py-3 font-bold text-white transition hover:bg-slate-800"
            >
              Explorar catálogo
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPlatformPage;
