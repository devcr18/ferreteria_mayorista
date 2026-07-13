import Header from "@/components/Header";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";

const PrivacyPolicyPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div>
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <main className="relative min-h-screen bg-stone-100">
        <Sidebar sidebarOpen={sidebarOpen} />

        <div className="px-6 py-8">
          <div className="mx-auto max-w-4xl rounded-lg bg-white p-8 shadow">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
              Ferreteria Mayorista Pro
            </p>
            <h1 className="mt-2 text-3xl font-black text-slate-900">
              Política de compras y privacidad
            </h1>

            <section className="mt-6 space-y-3 text-slate-700">
              <h2 className="text-xl font-bold text-slate-900">Condiciones B2B</h2>
              <p>
                La plataforma esta orientada a clientes profesionales, proveedores,
                talleres, constructoras y distribuidores que realizan pedidos por
                volumen. Los precios, stocks y formatos de venta pueden expresarse
                por unidad, caja, lote o pallet.
              </p>
              <p>
                Los pedidos quedan sujetos a validacion de disponibilidad, condiciones
                logísticas y confirmación comercial cuando el volumen requiera preparación
                especial.
              </p>
            </section>

            <section className="mt-6 space-y-3 text-slate-700">
              <h2 className="text-xl font-bold text-slate-900">Datos de clientes</h2>
              <p>
                Los datos de contacto se utilizan para gestionar altas profesionales,
                pedidos mayoristas, historiales de compra y comunicaciones operativas
                relacionadas con suministro industrial.
              </p>
            </section>

            <section className="mt-6 space-y-3 text-slate-700">
              <h2 className="text-xl font-bold text-slate-900">Proveedores</h2>
              <p>
                Los proveedores pueden administrar referencias, imagenes, descripciones,
                stock y condiciones comerciales. La administración puede retirar productos
                bloqueados, agotados o no conformes.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicyPage;
