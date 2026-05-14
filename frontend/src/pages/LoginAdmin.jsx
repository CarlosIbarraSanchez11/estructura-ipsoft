import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, Mail, Lock, ArrowLeft } from "lucide-react";
import { users } from "../data/users";

export default function LoginAdmin() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const iniciarSesion = (e) => {
    e.preventDefault();
    setError("");

    const usuarioValido = users.find(
      (user) =>
        user.correo === correo &&
        user.password === password
    );

    if (usuarioValido) {
      localStorage.setItem(
        "usuario",
        JSON.stringify(usuarioValido)
      );
      navigate("/dashboard");
    } else {
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6b7280] to-[#4b5563] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-8">
        
        {/* HEADER */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-[#6b7280] p-4 rounded-full mb-4">
            <ShieldAlert size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#6b7280]">Administración</h1>
          <p className="text-gray-600 text-sm mt-2">Ingresa tus credenciales</p>
        </div>

        {/* FORMULARIO */}
        <form onSubmit={iniciarSesion} className="space-y-4">
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <div className="flex items-center border-2 border-gray-300 rounded-lg px-4 py-2 focus-within:border-[#6b7280] transition">
              <Mail size={20} className="text-gray-400" />
              <input
                type="email"
                placeholder="admin@usil.edu.pe"
                className="w-full pl-3 py-2 outline-none bg-transparent"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Contraseña
            </label>
            <div className="flex items-center border-2 border-gray-300 rounded-lg px-4 py-2 focus-within:border-[#6b7280] transition">
              <Lock size={20} className="text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-3 py-2 outline-none bg-transparent"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#6b7280] text-white font-bold py-2 rounded-lg hover:bg-[#4b5563] transition mt-6"
          >
            INGRESAR
          </button>

        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          <button
            onClick={() => navigate("/")}
            className="text-[#6b7280] hover:underline flex items-center justify-center gap-2 w-full"
          >
            <ArrowLeft size={16} /> Volver al inicio
          </button>
        </p>
      </div>
    </div>
  );
}