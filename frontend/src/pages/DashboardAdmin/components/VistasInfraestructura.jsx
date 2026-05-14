import { FaBuilding } from "react-icons/fa6";

export default function VistasInfraestructura({
  vistaInfra,
  setVistaInfra,
  usuarioLogueado,
  sedeSeleccionada,
  setSedeSeleccionada,
  pabellonSeleccionado,
  setPabellonSeleccionado,
  pisoSeleccionado,
  setPisoSeleccionado,
  sedeFiltro,
  setSedeFiltro,
  zonales,
  sedes,
}) {
  // VISTA ZONALES
  if (vistaInfra === "zonal") {
    return (
      <>
        <button
          onClick={() => setVistaInfra("menu")}
          className="mb-8 text-[#7184a3] font-black"
        >
          ← VOLVER AL MENÚ
        </button>

        <p className="uppercase text-sm tracking-[6px] text-gray-400 font-bold mb-2">
          Gestión de zonales
        </p>

        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          ZONALES
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {zonales.map((zonal) => (
            <div
              key={zonal.id}
              onClick={() => {
                setSedeSeleccionada(zonal);
                setVistaInfra("sedes");
              }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#eef5ff] flex items-center justify-center mb-8">
                <FaBuilding className="text-2xl text-[#0456b3]" />
              </div>

              <h2 className="text-3xl font-black italic text-[#132238]">
                {zonal.nombre}
              </h2>

              <p className="mt-3 text-[#0456b3] font-black text-sm tracking-[2px] uppercase">
                Ver sedes
              </p>
            </div>
          ))}
        </div>
      </>
    );
  }

  // VISTA SEDES
  if (vistaInfra === "sedes") {
    return (
      <>
        <button
          onClick={() => setVistaInfra("zonal")}
          className="mb-8 text-[#7184a3] font-black"
        >
          ← VOLVER A ZONALES
        </button>

        <p className="uppercase text-sm tracking-[6px] text-gray-400 font-bold mb-2">
          Gestión de sedes
        </p>

        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {sedeSeleccionada?.nombre}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {sedeSeleccionada?.sedes.map((sede) => (
            <div
              key={sede.id}
              onClick={() => {
                setPabellonSeleccionado(sede);
                setVistaInfra("pabellones");
              }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <h2 className="text-3xl font-black italic text-[#132238]">
                {sede.nombre}
              </h2>

              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">
                Click para entrar
              </p>
            </div>
          ))}
        </div>
      </>
    );
  }

  // VISTA PABELLONES
  if (vistaInfra === "pabellones") {
    return (
      <>
        <button
          onClick={() => setVistaInfra("sedes")}
          className="mb-8 text-[#7184a3] font-black"
        >
          ← VOLVER A SEDES
        </button>

        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {pabellonSeleccionado?.nombre}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {pabellonSeleccionado?.pabellones.map((pabellon) => (
            <div
              key={pabellon.id}
              onClick={() => {
                setPisoSeleccionado(pabellon);
                setVistaInfra("pisos");
              }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <h2 className="text-3xl font-black italic text-[#132238]">
                {pabellon.nombre}
              </h2>

              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">
                Click para entrar
              </p>
            </div>
          ))}
        </div>
      </>
    );
  }

  // VISTA PISOS
  if (vistaInfra === "pisos") {
    return (
      <>
        <button
          onClick={() => setVistaInfra("pabellones")}
          className="mb-8 text-[#7184a3] font-black"
        >
          ← VOLVER A PABELLONES
        </button>

        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {pisoSeleccionado?.nombre}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {pisoSeleccionado?.pisos.map((piso) => (
            <div
              key={piso.id}
              onClick={() => {
                setVistaInfra("ambientes");
                setSedeFiltro(piso);
              }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <h2 className="text-3xl font-black italic text-[#132238]">
                {piso.nombre}
              </h2>

              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">
                Click para entrar
              </p>
            </div>
          ))}
        </div>
      </>
    );
  }

  // VISTA AMBIENTES
  if (vistaInfra === "ambientes") {
    return (
      <>
        <button
          onClick={() => setVistaInfra("pisos")}
          className="mb-8 text-[#7184a3] font-black"
        >
          ← VOLVER A PISOS
        </button>

        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {sedeFiltro?.nombre}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {sedeFiltro?.ambientes.map((ambiente) => (
            <div
              key={ambiente.id}
              className="bg-white rounded-[35px] p-8 shadow-md"
            >
              <h2 className="text-3xl font-black italic text-[#132238]">
                {ambiente.nombre}
              </h2>

              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">
                Ambiente registrado
              </p>
            </div>
          ))}
        </div>
      </>
    );
  }
}