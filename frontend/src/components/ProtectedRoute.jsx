import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const usuario = localStorage.getItem("usuario");
  
  console.log("ProtectedRoute - usuario en localStorage:", usuario); // ← AÑADE ESTO
  
  if (!usuario) {
    console.log("No hay usuario, redirigiendo a /administracion"); // ← Y ESTO
    return <Navigate to="/administracion" replace />;
  }

  console.log("Usuario encontrado, permitiendo acceso"); // ← Y ESTO
  return children;
}