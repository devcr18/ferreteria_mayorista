import React from "react";
import { Link } from "react-router-dom";
import { useTranslate } from "@/hooks/useTranslate";
import { AuthUtils } from "@/utils/AuthUtils";

interface SidebarProps {
  sidebarOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen }) => {
  const t = useTranslate();

  const isAdmin = AuthUtils.getAuthDetails().isAdmin;
  const isBussiness = AuthUtils.getAuthDetails().isBussiness;

  return (
    <div
      className={`absolute top-0 left-0 h-full w-[320px] bg-stone-100 shadow-lg transform transition-transform ${
        sidebarOpen
          ? "translate-x-0 ease-in duration-300"
          : "-translate-x-full ease-out duration-300"
      }`} style={{ zIndex: 99999 }}>
      <div className="py-4 px-3 flex flex-col gap-5">
        <div className="rounded-lg bg-slate-900 p-4 text-white">
          <p className="text-xs uppercase tracking-wide text-amber-300">Central mayorista</p>
          <p className="text-lg font-bold">Ferreteria y suministro industrial</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            to="/"
            className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 ease-in duration-100 text-center">
            Inicio
          </Link>

          <Link
            to="/catalogo"
            className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 ease-in duration-100 text-center">
            {t("Sidebar", "home")}
          </Link>

          <Link
            to="/sobre-plataforma"
            className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 ease-in duration-100 text-center">
            Sobre la plataforma
          </Link>

          <Link
            to="/ofertas-volumen"
            className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 ease-in duration-100 text-center">
            {t("Sidebar", "volumeDeals")}
          </Link>

          <Link
            to="/pedidos-mayoristas"
            className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 ease-in duration-100 text-center">
            {t("Sidebar", "wholesaleOrders")}
          </Link>

          <Link
            to="/panel-clientes"
            className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 ease-in duration-100 text-center">
            {t("Sidebar", "beforeCart")}
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            to="/proveedores"
            className={`bg-amber-500 text-slate-950 p-3 rounded-lg hover:bg-amber-400 ease-in duration-100 text-center font-semibold ${
              isBussiness ? "" : "pointer-events-none opacity-50"
            }`}>
            {t("Sidebar", "businessTools")}
          </Link>

          <Link
            to="/admin-clientes"
            className={`bg-amber-500 text-slate-950 p-3 rounded-lg hover:bg-amber-400 ease-in duration-100 text-center font-semibold ${
              isAdmin ? "" : "pointer-events-none opacity-50"
            }`}>
            {t("Sidebar", "adminTools")}
          </Link>
        </div>

        <div className="flex">
          <Link
            to="/privacy-policy"
            className="w-full bg-slate-700 text-white p-3 rounded-lg hover:bg-slate-600 ease-in duration-100 text-center">
            {t("Sidebar", "privacyPolicy")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
