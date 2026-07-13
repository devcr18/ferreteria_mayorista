import React from "react";
import ShoppingBasket from "@mui/icons-material/ShoppingBasket";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import { AuthUtils } from "@/utils/AuthUtils";

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const isLogged = AuthUtils.getAuthDetails().token !== "";

  return (
    <div className="w-full bg-white px-5 py-3 flex flex-col border-b border-gray-200">
      <div className="flex justify-between items-center gap-4">
        <MenuIcon
          sx={{ color: "#5f6368" }}
          fontSize="large"
          className="cursor-pointer"
          onClick={toggleSidebar}
        />

        <Link to="/" className="min-w-[190px] uppercase">
          <span className="block text-lg font-black leading-tight text-[#1a73e8]">
            FerreMayorista
          </span>
          <span className="block text-xs font-semibold tracking-wide text-[#5f6368]">
            suministro profesional
          </span>
        </Link>

        <Navbar/>

        {isLogged && (
          <Link to="/cart">
            <ShoppingBasket
              sx={{ color: "#5f6368" }}
              fontSize="large"
              className="cursor-pointer mr-2"
            />
          </Link>
        )}

        <Link
          to="/login"
          className="bg-[#1a73e8] text-white p-3 rounded-lg hover:bg-[#1558b0] ease-in duration-100 font-semibold"
        >
          {isLogged ? "Salir" : "Entrar"}
        </Link>
      </div>
    </div>
  );
};

export default Header;
