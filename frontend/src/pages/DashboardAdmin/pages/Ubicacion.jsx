import { useState } from "react";
import { zonales } from "../../../data/infraestructura";
import MenuInfraestructura from "../components/MenuInfraestructura";
import VistasInfraestructura from "../components/VistasInfraestructura";

export default function Ubicacion({ usuarioLogueado }) {
  const [vistaInfra, setVistaInfra] = useState("menu");
  const [sedeSeleccionada, setSedeSeleccionada] = useState(null);
  const [pabellonSeleccionado, setPabellonSeleccionado] = useState(null);
  const [pisoSeleccionado, setPisoSeleccionado] = useState(null);
  const [sedeFiltro, setSedeFiltro] = useState("TODOS");

  const sedes = zonales.flatMap((zonal) => zonal.sedes);

  const handleBackToMenu = () => {
    setVistaInfra("menu");
    setSedeSeleccionada(null);
    setPabellonSeleccionado(null);
    setPisoSeleccionado(null);
  };

  return (
    <>
      {vistaInfra === "menu" && (
        <MenuInfraestructura
          usuarioLogueado={usuarioLogueado}
          setVistaInfra={setVistaInfra}
          setSedeSeleccionada={setSedeSeleccionada}
          zonales={zonales}
        />
      )}

      {(vistaInfra === "zonal" ||
        vistaInfra === "sedes" ||
        vistaInfra === "pabellones" ||
        vistaInfra === "pisos" ||
        vistaInfra === "ambientes") && (
        <VistasInfraestructura
          vistaInfra={vistaInfra}
          setVistaInfra={setVistaInfra}
          usuarioLogueado={usuarioLogueado}
          sedeSeleccionada={sedeSeleccionada}
          setSedeSeleccionada={setSedeSeleccionada}
          pabellonSeleccionado={pabellonSeleccionado}
          setPabellonSeleccionado={setPabellonSeleccionado}
          pisoSeleccionado={pisoSeleccionado}
          setPisoSeleccionado={setPisoSeleccionado}
          sedeFiltro={sedeFiltro}
          setSedeFiltro={setSedeFiltro}
          zonales={zonales}
          sedes={sedes}
        />
      )}

      {(vistaInfra === "listaPabellones" ||
        vistaInfra === "listaPisos" ||
        vistaInfra === "listaAmbientes") && (
        <ListasGlobales
          vistaInfra={vistaInfra}
          setVistaInfra={setVistaInfra}
          sedes={sedes}
          zonales={zonales}
          setPabellonSeleccionado={setPabellonSeleccionado}
        />
      )}
    </>
  );
}

// Componente para listas globales
function ListasGlobales({
  vistaInfra,
  setVistaInfra,
  sedes,
  zonales,
  setPabellonSeleccionado,
}) {
  const [searchPabellones, setSearchPabellones] = useState("");
  const [sedeFiltro, setSedeFiltro] = useState("TODOS");

  if (vistaInfra === "listaPabellones") {
    return (
      <>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-10">
          <div>
            <button
              onClick={() => setVistaInfra("menu")}
              className="mb-5 text-[#7184a3] font-black"
            >
              ← VOLVER
            </button>
            <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238]">
              PABELLONES
            </h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            <input
              type="text"
              placeholder="Buscar pabellón..."
              value={searchPabellones}
              onChange={(e) => setSearchPabellones(e.target.value)}
              className="bg-white px-5 py-4 rounded-2xl border border-gray-200 outline-none font-bold w-full lg:w-[280px]"
            />

            <select
              value={sedeFiltro}
              onChange={(e) => setSedeFiltro(e.target.value)}
              className="bg-white px-5 py-4 rounded-2xl border border-gray-200 outline-none font-bold"
            >
              <option value="TODOS">TODAS LAS SEDES</option>
              {sedes.map((sede) => (
                <option key={sede.id} value={sede.nombre}>
                  {sede.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="hidden xl:grid xl:grid-cols-[2fr_1.5fr_1fr_1fr_0.8fr] gap-8 px-8 mb-5 text-gray-400 font-black text-sm uppercase">
          <p>Pabellón</p>
          <p>Sede</p>
          <p>Pisos</p>
          <p>Ambientes</p>
          <p className="text-right">Acción</p>
        </div>

        <div className="flex flex-col gap-5">
          {sedes
            .flatMap((sede) =>
              sede.pabellones.map((pabellon) => (
                <div
                  key={pabellon.id}
                  className="bg-white rounded-[30px] p-6 shadow-sm border border-gray-100 flex flex-col gap-5 xl:grid xl:grid-cols-[2fr_1.5fr_1fr_1fr_0.8fr] xl:items-center xl:gap-8"
                >
                  <div>
                    <h2 className="text-2xl font-black italic text-[#132238]">
                      {pabellon.nombre}
                    </h2>
                    <p className="text-sm text-[#8a9aba] font-bold uppercase mt-2">
                      Infraestructura
                    </p>
                  </div>

                  <div>
                    <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-xs font-black">
                      {sede.nombre}
                    </span>
                  </div>

                  <div>
                    <p className="font-black text-[#132238] text-lg">
                      {pabellon.pisos.length}
                    </p>
                  </div>

                  <div>
                    <p className="font-black text-[#0456b3] text-lg">
                      {pabellon.pisos.reduce(
                        (acc, piso) => acc + piso.ambientes.length,
                        0
                      )}
                    </p>
                  </div>

                  <div className="flex xl:justify-end">
                    <button
                      onClick={() => {
                        setPabellonSeleccionado(pabellon);
                        setVistaInfra("pisos");
                      }}
                      className="bg-[#0456b3] hover:bg-[#034696] text-white px-5 py-3 rounded-2xl font-black transition-all"
                    >
                      VER
                    </button>
                  </div>
                </div>
              ))
            )
            .filter(
              (el) =>
                el.key ||
                el.props.children[0].props.children.props.children
                  .toLowerCase()
                  .includes(searchPabellones.toLowerCase())
            )}
        </div>
      </>
    );
  }

  if (vistaInfra === "listaPisos") {
    return (
      <>
        <button
          onClick={() => setVistaInfra("menu")}
          className="mb-8 text-[#7184a3] font-black"
        >
          ← VOLVER
        </button>

        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          PISOS
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {sedes.flatMap((sede) =>
            sede.pabellones.flatMap((pabellon) =>
              pabellon.pisos.map((piso) => (
                <div
                  key={piso.id}
                  className="bg-white rounded-[35px] p-8 shadow-md"
                >
                  <h2 className="text-3xl font-black italic text-[#132238]">
                    {piso.nombre}
                  </h2>
                  <p className="mt-3 text-green-500 font-black text-sm uppercase">
                    {pabellon.nombre}
                  </p>
                </div>
              ))
            )
          )}
        </div>
      </>
    );
  }

  if (vistaInfra === "listaAmbientes") {
    return (
      <>
        <button
          onClick={() => setVistaInfra("menu")}
          className="mb-8 text-[#7184a3] font-black"
        >
          ← VOLVER
        </button>

        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          AMBIENTES
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {sedes.flatMap((sede) =>
            sede.pabellones.flatMap((pabellon) =>
              pabellon.pisos.flatMap((piso) =>
                piso.ambientes.map((ambiente) => (
                  <div
                    key={ambiente.id}
                    className="bg-white rounded-[35px] p-8 shadow-md"
                  >
                    <h2 className="text-3xl font-black italic text-[#132238]">
                      {ambiente.nombre}
                    </h2>
                    <p className="mt-3 text-purple-500 font-black text-sm uppercase">
                      {piso.nombre}
                    </p>
                  </div>
                ))
              )
            )
          )}
        </div>
      </>
    );
  }
}