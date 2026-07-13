import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useParams } from "react-router-dom";
import { AuthUtils } from "@/utils/AuthUtils";
import { ProductService } from "@/services/Products/ProductService";
import { useServices } from "@/hooks/useServices";
import { Product } from "@/services/Products/Props/ProductsResponse";
import { API_CONFIG } from "@/config/ApiConfig";
import image from "@/assets/img/no-image.webp";
import Swal from "sweetalert2";
import { ShoppingCartService } from "@/services/ShoppingCart/ShoppingCartService";
import { GenericResponse } from "@/services/GenericResponse";
import { formatCurrency } from "@/utils/textUtils";

const ProductPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productAdded, setProductAdded] = useState(false);
  const { id } = useParams();
  const isLogged = AuthUtils.getAuthDetails().token !== "";

  const {
    callService: callServiceGetProduct,
    data: product,
    errors: errorsGetProduct,
  } = useServices<Product>();
  const { callService: callServiceAddProduct, errors: errorsAddProduct } =
    useServices<GenericResponse>();

  const productService = new ProductService();
  const shoppingCartService = new ShoppingCartService();

  const onAddProduct = async () => {
    const data = await callServiceAddProduct(
      shoppingCartService.addProduct(Number(id))
    );
    if (data && !data.error) {
      setProductAdded(true);
    }
  };

  useEffect(() => {
    callServiceGetProduct(productService.getProduct(Number(id)));
  }, []);

  useEffect(() => {
    if (errorsGetProduct) {
      Swal.fire(
        "Error al cargar el producto",
        "Ha ocurrido un error inesperado, vuelve a intentarlo más tarde",
        "error"
      );
    }
    if (errorsAddProduct) {
      Swal.fire(
        "Error al añadir el lote",
        "Ha ocurrido un error inesperado, vuelve a intentarlo más tarde",
        "error"
      );
    }
  }, [errorsGetProduct, errorsAddProduct]);

  const available = product ? product.quantity - product.sold : 0;
  const cannotBuy =
    !product ||
    product.productBlocked ||
    product.userOwnerBlocked ||
    available <= 0 ||
    productAdded ||
    !isLogged;

  return (
    <div className="relative min-h-screen">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <main className="relative min-h-screen bg-stone-100">
        <Sidebar sidebarOpen={sidebarOpen} />

        <div className="mx-auto max-w-6xl p-6">
          {product ? (
            <div className="overflow-hidden rounded-lg bg-white shadow">
              <div className="grid gap-0 md:grid-cols-2">
                <div className="bg-stone-100">
                  <img
                    src={`${API_CONFIG.BASE_URL}${product.image}`}
                    alt={product.name}
                    className="h-full max-h-[520px] w-full object-cover"
                    onError={(e) => (e.currentTarget.src = image)}
                  />
                </div>
                <div className="flex flex-col gap-5 p-6">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
                      Ficha mayorista
                    </p>
                    <h1 className="mt-2 text-3xl font-black text-slate-900">
                      {product.name}
                    </h1>
                    <p className="mt-3 text-slate-700">{product.description}</p>
                  </div>

                  <div className="grid gap-3 rounded-lg bg-slate-900 p-4 text-white sm:grid-cols-3">
                    <div>
                      <p className="text-xs uppercase text-slate-300">Precio</p>
                      {isLogged && product.price !== null ? (
                        <p className="text-2xl font-black text-amber-300">
                          {formatCurrency(product.price)}
                        </p>
                      ) : (
                        <p className="text-sm font-bold text-amber-300">
                          Reservado para usuarios registrados
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="text-xs uppercase text-slate-300">Disponible</p>
                      <p className="text-2xl font-black">{available}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase text-slate-300">Proveedor</p>
                      <p className="font-bold">{product.productOwner}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">Categorías</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.categories?.map((category) => (
                        <span
                          key={category.id}
                          className="rounded bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-900"
                        >
                          {category.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">Condiciones comerciales</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.labels?.map((label) => (
                        <span
                          key={label.id}
                          className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700"
                        >
                          {label.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={onAddProduct}
                    disabled={cannotBuy}
                    className={`mt-auto rounded-md px-4 py-3 font-bold transition-colors ${
                      cannotBuy
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-amber-500 text-slate-950 hover:bg-amber-400"
                    }`}
                  >
                    {!isLogged ? "Inicia sesión para comprar" : productAdded ? "Lote añadido" : "Añadir al pedido mayorista"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-700">Cargando producto...</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProductPage;
