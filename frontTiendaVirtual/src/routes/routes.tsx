import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "@/pages/HomePage/HomePage";
import LandingPage from "@/pages/LandingPage/LandingPage";
import AboutPlatformPage from "@/pages/AboutPlatformPage/AboutPlatformPage";
import { LoginPage } from "@/pages/LoginPage/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage/RegisterPage";
import CartPage from "@/pages/CartPage/CartPage";
import { BussinessToolsPage } from "@/pages/BussinessToolsPage/BussinessToolsPage";
import PaymentPage from "@/pages/PaymentPage/PaymentPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage/PrivacyPolicyPage";
import ProductPage from "@/pages/ProductPage/ProductPage";
import BeforeCartPage from "@/pages/BeforeCartPage/BeforeCartPage";
import { TestPage } from "@/pages/TestPage/TestPage";
import { CreateProductPage } from "@/pages/CreateProductPage/CreateProductPage";
import { ModifyProductPage } from "@/pages/ModifyProduct/ModifyProductPage";
import { AdminToolsPage } from "@/pages/AdminToolsPage/AdminToolsPage";
import { InfoPage } from "@/pages/InfoPage/InfoPage";

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/proveedores" element={<BussinessToolsPage />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/historic-cart" element={<BeforeCartPage />} />
      <Route path="/panel-clientes" element={<BeforeCartPage />} />
      <Route path="/" element={<LandingPage />} />
      <Route path="/catalogo" element={<HomePage />} />
      <Route path="/sobre-plataforma" element={<AboutPlatformPage />} />
      <Route
        path="/pedidos-mayoristas"
        element={
          <InfoPage
            title="Pedidos al por mayor"
            subtitle="Centraliza compras recurrentes, solicita cantidades por lote y prepara reposiciones para obras, talleres y puntos de venta."
            items={[
              "Carrito preparado para pedidos con alto volumen y stock disponible.",
              "Productos organizados por cajas, pallets, bolsas y lotes profesionales.",
              "Historial de pedidos para clientes registrados y equipos de compras.",
            ]}
          />
        }
      />
      <Route
        path="/ofertas-volumen"
        element={
          <InfoPage
            title="Ofertas por volumen"
            subtitle="Catálogo enfocado en precios por caja cerrada, descuentos por pallet y líneas de alta rotación."
            items={[
              "Tornillería, consumibles y EPIs con presentación mayorista.",
              "Materiales de construcción y pinturas para compra recurrente.",
              "Etiquetas comerciales para identificar oportunidades de margen.",
            ]}
          />
        }
      />
      <Route path="/testPage" element={<TestPage/>} />
      <Route path="/gestion-productos/nuevo" element={<CreateProductPage/>} />
      <Route path="/gestion-productos/:id" element={<ModifyProductPage/>} />
      <Route path="/admin-tools" element={<AdminToolsPage/>} />
      <Route path="/admin-clientes" element={<AdminToolsPage/>} />
    </Routes>
  </Router>
);

export default AppRoutes;
