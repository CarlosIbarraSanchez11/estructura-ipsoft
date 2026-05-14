import { FaPenToSquare, FaTrash, FaUsers } from "react-icons/fa6";
import { zonales } from "../../../data/infraestructura";

const sedes = zonales.flatMap((zonal) => zonal.sedes);

export default function TablaUsuarios({ users, onEdit, onDelete }) {
  const obtenerNombreSede = (id) => {
    const sede = sedes.find((s) => s.id === id);
    return sede ? sede.nombre : "SIN SEDE";
  };

  return (
    <>
      <div className="hidden xl:grid xl:grid-cols-[2.2fr_1fr_1.4fr_1.2fr_0.7fr] xl:gap-8 px-10 mb-5 text-gray-400 font-bold text-sm uppercase">
        <p>Usuario</p>
        <p>Rol</p>
        <p>Módulo</p>
        <p>Sede</p>
        <p className="text-right">Acciones</p>
      </div>

      <div className="flex flex-col gap-6">
        {users.map((user, index) => (
          <div
            key={index}
            className="bg-white rounded-[35px] p-5 xl:p-8 shadow-sm border border-gray-100 flex flex-col gap-5 xl:grid xl:grid-cols-[2.2fr_1fr_1.4fr_1.2fr_0.7fr] xl:gap-8 xl:items-center"
          >
            <div className="flex items-center gap-5 min-w-0">
              <div className="w-14 h-14 rounded-2xl bg-[#eef5ff] flex items-center justify-center flex-shrink-0">
                <FaUsers className="text-[#0456b3]" />
              </div>
              <div className="min-w-0">
                <h3 className="font-black italic text-lg 2xl:text-xl text-[#132238] break-words">
                  {user.nombre}
                </h3>
                <p className="text-gray-400 font-semibold break-all text-sm">
                  {user.correo}
                </p>
              </div>
            </div>

            <div>
              <span
                className={`px-6 py-2 rounded-full text-xs font-black whitespace-nowrap
                  ${
                    user.rol === "ADMIN"
                      ? "bg-purple-100 text-purple-600"
                      : user.rol === "INVITADO"
                      ? "bg-gray-200 text-gray-600"
                      : "bg-blue-100 text-[#0456b3]"
                  }
                `}
              >
                {user.rol}
              </span>
            </div>

            <div>
              <p className="font-black italic text-[#25364f] break-words">
                {user.modulo}
              </p>
            </div>

            <div>
              <p className="font-black italic text-[#0456b3] break-words">
                {obtenerNombreSede(user.sedeId)}
              </p>
            </div>

            <div className="flex xl:justify-end gap-6 text-gray-400 text-xl">
              <button
                onClick={() => onEdit(user)}
                className="hover:text-[#0456b3] transition-all"
              >
                <FaPenToSquare />
              </button>
              <button
                onClick={() => onDelete(user)}
                className="hover:text-red-500 transition-all"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}