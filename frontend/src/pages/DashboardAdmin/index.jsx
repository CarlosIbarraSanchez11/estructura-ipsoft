import { useState } from "react";
import AdminNavbar from "../../components/Admin/AdminNavbar"; 
import Usuario from "./pages/Usuario"; 

import MenuInfraestructura from "./components/MenuInfraestructura"; 

export default function DashboardAdmin() {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  
  const [menuActivo, setMenuActivo] = useState("usuarios"); 

  return (
    <div className="min-h-screen bg-gray-50 flex"> 
      
      <AdminNavbar 
        usuarioLogueado={usuario} 
        menuActivo={menuActivo} 
        setMenuActivo={setMenuActivo} 
      /> 

      <div className="p-8 flex-1 overflow-y-auto h-screen">
        
        {menuActivo === "usuarios" && (
          <Usuario usuarioLogueado={usuario} />
        )}

        {menuActivo === "infraestructura" && (
          <MenuInfraestructura /> 
        )}

      </div>
    </div>
  );
}