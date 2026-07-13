import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GenericResponse } from "@/services/GenericResponse";
import { API_CONFIG } from "@/config/ApiConfig";
import { useServices } from "@/hooks/useServices";
import { ShoppingCartService } from "@/services/ShoppingCart/ShoppingCartService";
import Swal from "sweetalert2";
import img from "@/assets/img/no-image.webp";
import { formatCurrency } from "@/utils/textUtils";

interface CardProps {
  id: number;
  name: string;
  image: string;
  price: number | null;
  quantity: number;
  isLogged: boolean;
}

const Card: React.FC<CardProps> = ({ id, name, image, price, quantity, isLogged }) => {
  const [added, setAdded] = useState(false);
  const { callService, errors } = useServices<GenericResponse>();
  const shoppingCartService = new ShoppingCartService();

  const onAddProduct = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLogged) {
      Swal.fire("Acceso profesional", "Inicia sesión para ver precios y crear pedidos mayoristas.", "info");
      return;
    }
    const data = await callService(shoppingCartService.addProduct(id));
    if (data && !data.error) {
      setAdded(true);
    }
  };

  useEffect(() => {
    if (errors) {
      Swal.fire("Error al añadir el lote", errors.message, "error");
    }
  }, [errors]);

  return (
    <Link
      to={`/product/${id}`}
      className="flex flex-1 flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="h-48 w-full bg-stone-100">
        <img
          alt={name}
          src={`${API_CONFIG.BASE_URL}${image}`}
          onError={(e) => (e.currentTarget.src = img)}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
            Venta mayorista
          </p>
          <h3 className="mt-1 min-h-12 text-lg font-bold text-slate-900">{name}</h3>
        </div>

        {isLogged && price !== null ? (
          <p className="text-2xl font-black text-slate-950">
            {formatCurrency(price)}
            <span className="ml-1 text-sm font-medium text-slate-500">/ unidad</span>
          </p>
        ) : (
          <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2">
            <p className="font-bold text-amber-900">Precio reservado</p>
            <p className="text-sm text-amber-800">Inicia sesión para ver condiciones mayoristas.</p>
          </div>
        )}

        <p className="rounded-md bg-stone-100 px-3 py-2 text-sm font-semibold text-slate-700">
          Stock disponible: {quantity.toLocaleString("en-US")} unidades
        </p>

        <button
          type="button"
          disabled={added || quantity === 0 || !isLogged}
          className={`mt-auto w-full rounded-md px-4 py-2 font-semibold transition-colors ${
            added || quantity === 0 || !isLogged
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-amber-500 text-slate-950 hover:bg-amber-400"
          }`}
          onClick={onAddProduct}
        >
          {!isLogged ? "Inicia sesión para comprar" : added ? "Lote añadido" : "Añadir al pedido"}
        </button>
      </div>
    </Link>
  );
};

export default Card;
