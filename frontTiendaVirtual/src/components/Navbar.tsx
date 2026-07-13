import { useProductStateStore } from "@/store/productStateStore";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const name = useProductStateStore((e) => e.getState().name);
  const changeName = useProductStateStore((e) => e.changeName);
  const onRequestFindProduct = useProductStateStore((e) => e.onRequestFindProduct);

  const handleSearchClick = () => {
    onRequestFindProduct();
    navigate("/catalogo");
  };

  return (
    <div className="w-full mr-3 flex">
      <input
        placeholder="Buscar herramientas, tornillería, electricidad..."
        className="w-full bg-white px-3 py-2 rounded-md border-none"
        value={name}
        onChange={e => changeName(e.target.value)}
      />
      <button
        onClick={handleSearchClick}
        className="ml-2 bg-amber-500 text-slate-950 px-4 py-2 rounded-md hover:bg-amber-400 ease-in duration-100 font-semibold">
        Buscar
      </button>
    </div>
  );
};

export default Navbar;
