import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { users } from "../../../data/users";
import { zonales } from "../../../data/infraestructura";
import ModalCrearUsuario from "../components/ModalCrearUsuario";
import ModalEditarUsuario from "../components/ModalEditarUsuario";
import ModalEliminarUsuario from "../components/ModalEliminarUsuario";
import TablaUsuarios from "../components/TablaUsuarios";

const sedes = zonales.flatMap((zonal) => zonal.sedes);

export default function Usuario({ usuarioLogueado }) {
  const [openModal, setOpenModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [paginaActual, setPaginaActual] = useState(1);
  const [sedeFiltro, setSedeFiltro] = useState("TODOS");
  const [moduloFiltro, setModuloFiltro] = useState("TODOS");
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  const usuariosPorPagina = 5;

  const handleEditClick = (usuario) => {
    setUsuarioSeleccionado(usuario);
    setOpenEditModal(true);
  };

  const handleDeleteClick = (usuario) => {
    setUsuarioSeleccionado(usuario);
    setOpenDeleteModal(true);
  };

  const filteredUsers = users.filter((user) => {
    const filtroSede =
      sedeFiltro === "TODOS" ? true : user.sedeId === Number(sedeFiltro);
    const filtroModulo =
      moduloFiltro === "TODOS" ? true : user.modulo === moduloFiltro;
    return filtroSede && filtroModulo;
  });

  const paginatedUsers = filteredUsers.slice(
    (paginaActual - 1) * usuariosPorPagina,
    paginaActual * usuariosPorPagina
  );

  const totalPages = Math.ceil(filteredUsers.length / usuariosPorPagina);

  return (
    <>
      {/* TOP */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-5 mb-10">
        <div>
          <p className="uppercase text-sm tracking-[6px] text-gray-400 font-bold mb-2">
            Administración
          </p>
          <h1 className="text-2xl lg:text-4xl font-black text-[#0456b3] italic">
            BIENVENIDO, {usuarioLogueado?.nombre}
          </h1>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-[#0456b3] hover:bg-[#034696] text-white px-8 py-4 rounded-2xl font-bold text-sm flex items-center gap-3 shadow-xl transition-all"
        >
          <FaPlus /> NUEVO USUARIO
        </button>
      </div>

      {/* FILTROS */}
      <div className="flex flex-col lg:flex-row gap-5 mb-8">
        <select
          value={sedeFiltro}
          onChange={(e) => setSedeFiltro(e.target.value)}
          className="bg-white px-5 py-4 w-full lg:w-auto rounded-2xl border border-gray-200 font-bold outline-none"
        >
          <option value="TODOS">TODAS LAS SEDES</option>
          {sedes.map((sede) => (
            <option key={sede.id} value={sede.id}>
              {sede.nombre}
            </option>
          ))}
        </select>

        <select
          value={moduloFiltro}
          onChange={(e) => setModuloFiltro(e.target.value)}
          className="bg-white w-full lg:w-auto px-5 py-4 rounded-2xl border border-gray-200 font-bold outline-none"
        >
          <option value="TODOS">TODOS LOS MÓDULOS</option>
          <option value="CONFIGURACION">CONFIGURACION</option>
          <option value="EXTINTORES">EXTINTORES</option>
          <option value="INVENTARIO, EXTINTORES">INVENTARIO, EXTINTORES</option>
        </select>
      </div>

      {/* TABLA */}
      <TablaUsuarios
        users={paginatedUsers}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      {/* PAGINACIÓN */}
      <div className="flex justify-center items-center gap-3 mt-10 flex-wrap">
        <button
          onClick={() => setPaginaActual((prev) => (prev > 1 ? prev - 1 : prev))}
          className="px-5 py-3 rounded-2xl bg-white border border-gray-200 font-bold hover:bg-[#0456b3] hover:text-white transition-all"
        >
          ← Anterior
        </button>

        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => setPaginaActual(index + 1)}
            className={`w-12 h-12 rounded-2xl font-black transition-all
              ${
                paginaActual === index + 1
                  ? "bg-[#0456b3] text-white"
                  : "bg-white border border-gray-200 text-[#132238]"
              }
            `}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() =>
            setPaginaActual((prev) => (prev < totalPages ? prev + 1 : prev))
          }
          className="px-5 py-3 rounded-2xl bg-white border border-gray-200 font-bold hover:bg-[#0456b3] hover:text-white transition-all"
        >
          Siguiente →
        </button>
      </div>

      {/* MODALES */}
      {openModal && (
        <ModalCrearUsuario
          onClose={() => setOpenModal(false)}
          sedes={sedes}
        />
      )}

      {openEditModal && (
        <ModalEditarUsuario
          usuario={usuarioSeleccionado}
          onClose={() => setOpenEditModal(false)}
          sedes={sedes}
        />
      )}

      {openDeleteModal && (
        <ModalEliminarUsuario
          usuario={usuarioSeleccionado}
          onClose={() => setOpenDeleteModal(false)}
        />
      )}
    </>
  );
}