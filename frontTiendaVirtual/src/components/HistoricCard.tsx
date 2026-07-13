import { API_CONFIG } from "@/config/ApiConfig";
import { useTranslate } from "@/hooks/useTranslate";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import img from "@/assets/img/no-image.webp";
import { formatCurrency } from "@/utils/textUtils";

const HistoricCard = ({ date, products }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleAccordion = () => {
    setIsExpanded(!isExpanded);
  };

  const t = useTranslate();

  const totalAmount = formatCurrency(
    products.reduce((sum, product) => sum + product.quantity * product.price, 0)
  );

  return (
    <div className="w-100 flex flex-col gap-2">
      <div className="w-full flex flex-col gap-2 border p-3 rounded-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-center">
            {t("beforeCart", "date")}: {date}
          </h3>
          <h4 className="text-center">
            {t("beforeCart", "total")}: {totalAmount}
          </h4>
        </div>
        {isExpanded && (
          <div className="mt-2 flex flex-1 flex-col gap-5">
            {products.map((product, index) => (
              <Link to={`/product/${product.id}`}>
                <div key={index} className="flex items-center justify-between">
                  <img
                    alt="No image"
                    className="h-[100px]"
                    src={`${API_CONFIG.BASE_URL}${product.image}`}
                    onError={(e) => (e.currentTarget.src = img)}
                  />
                  <span> {product.name}</span>
                  <span>{formatCurrency(product.price)}</span>
                  <span>{product.quantity.toLocaleString("en-US")}</span>
                  <span>{formatCurrency(product.quantity * product.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={toggleAccordion}
        type="button"
        className="py-2 px-2 bg-amber-500 w-100 rounded-lg text-white"
      >
        {isExpanded ? "Contraer" : "Expandir"}
      </button>
    </div>
  );
};

export default HistoricCard;
