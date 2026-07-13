import React from "react";
import { API_CONFIG } from "@/config/ApiConfig";
import image from "@/assets/img/no-image.webp";
import { useNavigate } from "react-router-dom";
import { formatCurrency } from "@/utils/textUtils";

interface Props {
  id: number;
  image: string;
  name: string;
  price: number | string;
  quantity: number;
  totalAvailable: number;
  productBlocked: boolean;
  onBlockProduct: (id: number) => void;
}

export const Card = (props: Props) => {
  const navigate = useNavigate();

  const goToModifyPage = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (!props.productBlocked) {
      navigate(`/gestion-productos/${props.id}`);
    }
  };

  return (
    <div className="w-full max-w-sm bg-white border border-stone-200 rounded-lg shadow-sm">
      <a href="#" onClick={goToModifyPage}>
        <img
          className="p-6 rounded-t-lg h-48 w-full object-cover bg-stone-100"
          src={`${API_CONFIG.BASE_URL}${props.image}`}
          alt="product image"
          onError={(e) => (e.currentTarget.src = image)}
        />
      </a>
      <div className="px-5 pb-5">
        <a href="#">
          <h5 className="text-xl font-semibold tracking-tight text-slate-900">
            {props.name}
          </h5>
        </a>

        <div className="mt-2 text-sm text-slate-700">
          <p>
            <strong>Stock total:</strong> {props.quantity.toLocaleString("en-US")}
          </p>
          <p>
            <strong>Disponible para venta:</strong>{" "}
            {props.totalAvailable.toLocaleString("en-US")}
          </p>
          <p>
            <strong>Vendidos:</strong>{" "}
            {(props.quantity - props.totalAvailable).toLocaleString("en-US")}
          </p>
        </div>

        {props.productBlocked && (
          <p className="mt-1 text-xs text-red-500">
            Producto retirado del catálogo. Contacta con administración para revisarlo.
          </p>
        )}

        <div className="flex items-center justify-between mt-4">
          <span className="text-3xl font-bold text-slate-900">
            {formatCurrency(props.price)}
          </span>
          <button
            onClick={(e) => props.onBlockProduct(props.id)}
            className={`text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center 
    ${
      props.productBlocked
        ? "bg-gray-400 cursor-not-allowed dark:bg-gray-600"
        : "bg-red-600 hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-500 dark:hover:bg-red-600 dark:focus:ring-red-700"
    }`}
            disabled={props.productBlocked}
          >
            Retirar
          </button>
        </div>
      </div>
    </div>
  );
};
