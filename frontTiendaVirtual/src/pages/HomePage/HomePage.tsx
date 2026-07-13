import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Card from "@/components/Card";
import { useServices } from "@/hooks/useServices";
import { ProductService } from "@/services/Products/ProductService";
import { useProductStateStore } from "@/store/productStateStore";
import { Paginator } from "@/components/Paginator";
import { ProductsResponse } from "@/services/Products/Props/ProductsResponse";
import Swal from "sweetalert2";
import { AuthUtils } from "@/utils/AuthUtils";

const HomePage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const changePriceOrder = useProductStateStore((e) => e.changePriceOrder);
  const changeNewestOrder = useProductStateStore((e) => e.changeNewestOrder);
  const flushOrder = useProductStateStore((e) => e.flushOrder);
  const flushPrice = useProductStateStore((e) => e.flushPrice);
  const name = useProductStateStore((e) => e.getState().name);
  const order = useProductStateStore((e) => e.getState().order);
  const price = useProductStateStore((e) => e.getState().price);
  const requestFindProduct = useProductStateStore((e) => e.requestFindProduct);
  const isLogged = AuthUtils.getAuthDetails().token !== "";

  const { callService, errors, isLoading, data } =
    useServices<ProductsResponse>();
  const productService = new ProductService();

  const getProducts = async (page: number) => {
    await callService(
      productService.getProducts({
        name,
        order,
        price,
        page,
      })
    );
  };

  const orderByAntique = async () => {
    flushPrice();
    changeNewestOrder();
    const state = useProductStateStore.getState();
    await callService(
      productService.getProducts({
        page: 1,
        name: state.name,
        order: state.order,
        price: state.price,
      })
    );
  };

  const orderByPrice = async () => {
    flushOrder();
    changePriceOrder();
    const state = useProductStateStore.getState();
    await callService(
      productService.getProducts({
        page: 1,
        name: state.name,
        order: state.order,
        price: state.price,
      })
    );
  };

  useEffect(() => {
    getProducts(1);
  }, [requestFindProduct]);

  useEffect(() => {
    getProducts(1);
  }, []);

  useEffect(() => {
    if (errors) {
      Swal.fire(
        "Error al cargar el catálogo",
        "Ha ocurrido un error al cargar los productos: " + JSON.stringify(errors),
        "error"
      );
    }
  }, [errors]);

  return (
    <div>
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <main className="relative min-h-screen bg-stone-100">
        <Sidebar sidebarOpen={sidebarOpen} />

        <div className="px-6 py-6 lg:px-10">
          <section className="mb-6 rounded-lg bg-slate-900 p-6 text-white shadow">
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
                  Catálogo público mayorista
                </p>
                <h1 className="mt-2 text-4xl font-black">
                  Suministro industrial para obras, talleres y distribuidores.
                </h1>
                <p className="mt-3 max-w-3xl text-slate-200">
                  Explora herramientas, materiales de construcción, tornillería,
                  electricidad, plomería y pinturas. Inicia sesión para ver precios y preparar pedidos.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="text-2xl font-bold text-amber-300">25+</p>
                  <p className="text-sm text-slate-200">líneas activas</p>
                </div>
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="text-2xl font-bold text-amber-300">24/48h</p>
                  <p className="text-sm text-slate-200">preparación</p>
                </div>
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="text-2xl font-bold text-amber-300">pallet</p>
                  <p className="text-sm text-slate-200">compra por volumen</p>
                </div>
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="text-2xl font-bold text-amber-300">B2B</p>
                  <p className="text-sm text-slate-200">clientes profesionales</p>
                </div>
              </div>
            </div>
          </section>

          <div className="mb-5 flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Catálogo profesional</h2>
              <p className="text-sm text-slate-600">
                Ordena por entrada al catálogo. Los precios mayoristas están disponibles para usuarios registrados.
              </p>
            </div>
            <div className="flex flex-col gap-2 lg:flex-row">
              <button
                id="filterPrice"
                type="button"
                className="bg-slate-800 text-white p-3 rounded-lg hover:bg-slate-700 ease-in duration-100"
                onClick={orderByAntique}
                disabled={isLoading}
              >
                Entrada al catálogo:{" "}
                {order === "asc"
                  ? "Más antiguo a más nuevo"
                  : order === "desc"
                  ? "Más nuevo a más antiguo"
                  : "Sin uso de este filtro"}
              </button>

              <button
                id="filterNew"
                type="button"
                className={`bg-amber-500 text-slate-950 p-3 rounded-lg hover:bg-amber-400 ease-in duration-100 font-semibold ${
                  isLogged ? "" : "cursor-not-allowed opacity-60"
                }`}
                onClick={orderByPrice}
                disabled={isLoading || !isLogged}
                title={isLogged ? undefined : "Inicia sesión para ordenar por precio"}
              >
                Filtro por precio:{" "}
                {price === "asc"
                  ? "Más barato a más caro"
                  : price === "desc"
                  ? "Más caro a más barato"
                  : "Sin uso de este filtro"}
              </button>
            </div>
          </div>

          <div className="w-full mt-3 h-1/2">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data?.products.map((product) => (
                <Card
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  quantity={product.quantity - product.sold}
                  isLogged={isLogged}
                />
              ))}
            </div>
          </div>

          <div className="pt-10 flex justify-center">
            <Paginator
              currentPage={data?.pages.actualPage || 1}
              totalPages={data?.pages.totalPages || 1}
              onChangePage={(page) => getProducts(page)}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
