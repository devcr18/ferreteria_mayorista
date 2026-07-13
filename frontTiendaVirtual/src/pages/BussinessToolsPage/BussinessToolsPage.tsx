import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { BussinessProducts } from "./components/BussinessProducts";
import { AuthUtils } from "@/utils/AuthUtils";
import { useNavigate } from "react-router-dom";
import { Paginator } from "@/components/Paginator";
import { useServices } from "@/hooks/useServices";
import { BussinessToolsService } from "@/services/BussinessTools/BussinessToolsService";
import { GetProducts } from "@/services/BussinessTools/Props/GetProducts";
import { GenericResponse } from "@/services/GenericResponse";
import Swal from "sweetalert2";

export const BussinessToolsPage = () => {
  const isUserLogged = AuthUtils.getAuthDetails().token !== "";
  const isBussinessUser = AuthUtils.getAuthDetails().isBussiness;
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const {
    callService: getProductsService,
    errors: errorsGetProduct,
    data,
  } = useServices<GetProducts>();
  const { callService: blockProductService, errors: errorsBlockProduct } =
    useServices<GenericResponse>();

  const bussinessToolsService = new BussinessToolsService();

  const getProducts = async (page: number) => {
    await getProductsService(bussinessToolsService.getProducts(page));
  };

  const onBlockProduct = async (id: number) => {
    Swal.fire({
      title: "¿Retirar esta referencia del catálogo?",
      html: "El producto dejara de mostrarse a clientes y no podra agregarse a pedidos.",
      showCancelButton: true,
      confirmButtonText: "Retirar producto",
      icon: "warning",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await blockProductService(bussinessToolsService.blockProduct(id));
        await getProducts(data?.pages.actualPage || 1);
        Swal.fire("Producto retirado", "", "success");
      }
    });
  };

  useEffect(() => {
    getProducts(1);
  }, []);

  useEffect(() => {
    if (!isUserLogged) {
      navigate("/login");
    }
    if (!isBussinessUser) {
      navigate("/");
    }
  }, []);

  const onChangePage = async (page: number) => {
    getProducts(page);
  };

  useEffect(() => {
    if (errorsGetProduct) {
      Swal.fire(
        "Error al obtener los productos, inténtalo más tarde por favor",
        JSON.stringify(errorsGetProduct),
        "error"
      );
    }
    if (errorsBlockProduct) {
      Swal.fire(
        "Error al retirar el producto, inténtalo más tarde por favor",
        JSON.stringify(errorsBlockProduct),
        "error"
      );
    }
  }, [errorsGetProduct, errorsBlockProduct]);

  return (
    <div className="relative h-full">
      <Header toggleSidebar={toggleSidebar} />

      <main className="relative min-h-screen bg-stone-100">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col gap-4 p-4">
          <div className="rounded-lg bg-slate-900 p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">
              Panel de proveedores
            </p>
            <h1 className="text-3xl font-black">Gestión de catálogo mayorista</h1>
            <p className="mt-2 max-w-3xl text-slate-200">
              Publica productos por caja, lote o pallet, revisa stock disponible y retira referencias agotadas.
            </p>
          </div>
          <div>
            <button
              type="button"
              className="text-slate-950 bg-amber-500 hover:bg-amber-400 focus:ring-4 focus:ring-amber-200 font-bold rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none"
              onClick={() => navigate("/gestion-productos/nuevo")}
            >
              Crear producto mayorista
            </button>
          </div>
          <div>
            <BussinessProducts
              products={data?.products || []}
              onBlockProduct={onBlockProduct}
            />
          </div>
          <div>
            <Paginator
              currentPage={data?.pages.actualPage || 1}
              totalPages={data?.pages.totalPages || 1}
              onChangePage={onChangePage}
            />
          </div>
        </div>
      </main>
    </div>
  );
};
