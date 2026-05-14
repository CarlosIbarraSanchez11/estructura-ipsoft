import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import LoginAdmin from "./pages/LoginAdmin";
import DashboardAdmin from "./pages/DashboardAdmin";

// POR MIENTRAS PARA PRUEBAS 
import VisitasLogin from "./pages/modulos/visitas/Login";
import VisitasDashboard from "./pages/modulos/visitas/Dashboard";
import ProveedoresLogin from "./pages/modulos/proveedores/Login";
import ProveedoresDashboard from "./pages/modulos/proveedores/Dashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/administracion" element={<LoginAdmin />} />
      <Route path="/dashboard" element={<DashboardAdmin />} />

      <Route path="/visitas/login" element={<VisitasLogin />} />
      <Route path="/visitas/dashboard" element={<VisitasDashboard />} />
      
      <Route path="/proveedores/login" element={<ProveedoresLogin />} />
      <Route path="/proveedores/dashboard" element={<ProveedoresDashboard />} />
    </Routes>
  );
}