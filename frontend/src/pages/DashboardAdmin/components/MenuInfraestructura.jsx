import React, { useState } from "react";
import { FaBuilding, FaPlus } from "react-icons/fa6";

const mockZonales = [
  {
    id: 1,
    nombre: "LIMA",
    sedes: [
      {
        id: 101,
        nombre: "CAMPUS I",
        pabellones: [
          {
            id: 1001,
            nombre: "A",
            pisos: [
              { 
                id: 10001, 
                nombre: "1",
                ambientes: [
                  { id: 100001, nombre: "LABORATORIO DE CÓMPUTO 101" },
                  { id: 100002, nombre: "AULA 102" }
                ]
              },
              { 
                id: 10002, 
                nombre: "2",
                ambientes: [
                  { id: 100003, nombre: "AULA 201" },
                  { id: 100004, nombre: "AULA 202" }
                ]
              }
            ]
          },
          {
            id: 1002,
            nombre: "B",
            pisos: [
              { 
                id: 10003, 
                nombre: "1",
                ambientes: [] 
              }
            ]
          }
        ]
      },
      {
        id: 102,
        nombre: "CAMPUS II",
        pabellones: [
          {
            id: 1003,
            nombre: "Z",
            pisos: [
              { 
                id: 10004, 
                nombre: "1",
                ambientes: [
                  { id: 100005, nombre: "AUDITORIO PRINCIPAL" }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 2,
    nombre: "AREQUIPA",
    sedes: [] 
  }
];

export default function ModuloInfraestructura({ usuarioLogueado, zonales = mockZonales, sedes = [] }) {
  
  const [vistaInfra, setVistaInfra] = useState("menu");
  const [sedeSeleccionada, setSedeSeleccionada] = useState(null);
  const [pabellonSeleccionado, setPabellonSeleccionado] = useState(null);
  const [pisoSeleccionado, setPisoSeleccionado] = useState(null);
  const [sedeFiltro, setSedeFiltro] = useState(null);

  const [formZonal, setFormZonal] = useState("");
  const [formSede, setFormSede] = useState("");
  const [formPabellon, setFormPabellon] = useState("");
  const [formPiso, setFormPiso] = useState("");
  const [nuevoAmbiente, setNuevoAmbiente] = useState("");

  const handleNavegacion = (vista) => {
    setSedeSeleccionada(null);
    setPabellonSeleccionado(null);
    setPisoSeleccionado(null);
    setSedeFiltro(null);
    setVistaInfra(vista);
  };

  const opcionesMenu = [
    { id: "zonal", titulo: "ZONAL", subtitulo: "Ver zonales", bgIcon: "bg-[#eef5ff]", textColor: "text-[#0456b3]" },
    { id: "sedes", titulo: "SEDES", subtitulo: "Lista global", bgIcon: "bg-[#eef5ff]", textColor: "text-[#0456b3]" },
    { id: "pabellones", titulo: "PABELLONES", subtitulo: "Lista global", bgIcon: "bg-orange-100", textColor: "text-orange-500" },
    { id: "pisos", titulo: "PISOS", subtitulo: "Lista global", bgIcon: "bg-green-100", textColor: "text-green-500" },
    { id: "ambientes", titulo: "AMBIENTES", subtitulo: "Lista global", bgIcon: "bg-purple-100", textColor: "text-purple-500" },
  ];


  if (vistaInfra === "menu") {
    return (
      <div className="w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <p className="uppercase text-sm tracking-[6px] text-gray-400 font-bold mb-2">Sistema ICURA</p>
            <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] uppercase">
              BIENVENIDO, {usuarioLogueado?.nombre || "USUARIO"}
            </h1>
          </div>
          
          {/* BOTÓN PARA ABRIR FORMULARIO DE CREACIÓN */}
          <button 
            onClick={() => setVistaInfra("crear")}
            className="bg-[#25D366] hover:bg-[#1ebe57] text-white px-6 py-4 rounded-full font-black flex items-center gap-2 shadow-lg transition-transform hover:scale-105"
          >
            <FaPlus /> NUEVO AMBIENTE
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {opcionesMenu.map((opcion) => (
            <div
              key={opcion.id}
              onClick={() => handleNavegacion(opcion.id)}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${opcion.bgIcon} group-hover:scale-110 transition-transform`}>
                <FaBuilding className={`text-2xl ${opcion.textColor}`} />
              </div>
              <h2 className="text-3xl font-black italic text-[#132238]">{opcion.titulo}</h2>
              <p className={`mt-3 font-black text-sm tracking-[2px] uppercase ${opcion.textColor}`}>{opcion.subtitulo}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (vistaInfra === "crear") {
    
    // Buscamos si lo que escribió el usuario ya existe para sugerirle los hijos
    const zonalElegida = zonales.find(z => z.nombre.toLowerCase() === formZonal.toLowerCase());
    const sedesDisponibles = zonalElegida ? zonalElegida.sedes : [];

    const sedeElegida = sedesDisponibles.find(s => s.nombre.toLowerCase() === formSede.toLowerCase());
    const pabellonesDisponibles = sedeElegida ? sedeElegida.pabellones : [];

    const pabellonElegido = pabellonesDisponibles.find(p => p.nombre.toLowerCase() === formPabellon.toLowerCase());
    const pisosDisponibles = pabellonElegido ? pabellonElegido.pisos : [];

    // Resetear sub-niveles cuando se cambia un nivel superior para no mezclar datos
    const handleZonalChange = (val) => { setFormZonal(val.toUpperCase()); setFormSede(""); setFormPabellon(""); setFormPiso(""); };
    const handleSedeChange = (val) => { setFormSede(val.toUpperCase()); setFormPabellon(""); setFormPiso(""); };
    const handlePabellonChange = (val) => { setFormPabellon(val.toUpperCase()); setFormPiso(""); };
    const handlePisoChange = (val) => { setFormPiso(val.toUpperCase()); };

    const handleSubmit = (e) => {
      e.preventDefault();
      alert(`Guardando en BD:\nJerarquía: ${formZonal} > ${formSede} > ${formPabellon} > Piso ${formPiso}\nNuevo Ambiente: ${nuevoAmbiente}`);
      setVistaInfra("menu"); 
      setNuevoAmbiente(""); // Limpiamos para el próximo
    };

    return (
      <div className="w-full max-w-4xl mx-auto">
        <button onClick={() => setVistaInfra("menu")} className="mb-8 text-[#7184a3] font-black hover:text-[#132238] transition-colors">
          ← VOLVER AL MENÚ
        </button>
        <p className="uppercase text-sm tracking-[6px] text-gray-400 font-bold mb-2">Creación de Infraestructura</p>
        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">NUEVO AMBIENTE</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-[35px] p-8 shadow-md flex flex-col gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. ZONAL */}
            <div className="flex flex-col gap-2">
              <label className="font-bold text-[#132238] text-sm uppercase">1. Zonal</label>
              <input 
                list="lista-zonales"
                value={formZonal} 
                onChange={(e) => handleZonalChange(e.target.value)} 
                placeholder="Ej: LIMA o seleccione..."
                required 
                className="bg-gray-50 px-5 py-4 rounded-2xl border border-gray-200 outline-none font-bold placeholder-gray-400 focus:border-[#0456b3] transition-colors"
              />
              <datalist id="lista-zonales">
                {zonales.map(z => <option key={z.id} value={z.nombre} />)}
              </datalist>
            </div>

            {/* 2. SEDE */}
            <div className="flex flex-col gap-2">
              <label className="font-bold text-[#132238] text-sm uppercase">2. Sede</label>
              <input 
                list="lista-sedes"
                value={formSede} 
                onChange={(e) => handleSedeChange(e.target.value)} 
                disabled={!formZonal} 
                placeholder={formZonal ? "Ej: CAMPUS I o seleccione..." : "Primero escriba la Zonal"}
                required 
                className="bg-gray-50 px-5 py-4 rounded-2xl border border-gray-200 outline-none font-bold disabled:opacity-50 placeholder-gray-400 focus:border-[#0456b3] transition-colors"
              />
              <datalist id="lista-sedes">
                {sedesDisponibles.map(s => <option key={s.id} value={s.nombre} />)}
              </datalist>
            </div>

            {/* 3. PABELLÓN */}
            <div className="flex flex-col gap-2">
              <label className="font-bold text-[#132238] text-sm uppercase">3. Pabellón</label>
              <input 
                list="lista-pabellones"
                value={formPabellon} 
                onChange={(e) => handlePabellonChange(e.target.value)} 
                disabled={!formSede} 
                placeholder={formSede ? "Ej: A o seleccione..." : "Primero escriba la Sede"}
                required 
                className="bg-gray-50 px-5 py-4 rounded-2xl border border-gray-200 outline-none font-bold disabled:opacity-50 placeholder-gray-400 focus:border-[#0456b3] transition-colors"
              />
              <datalist id="lista-pabellones">
                {pabellonesDisponibles.map(p => <option key={p.id} value={p.nombre} />)}
              </datalist>
            </div>

            {/* 4. PISO */}
            <div className="flex flex-col gap-2">
              <label className="font-bold text-[#132238] text-sm uppercase">4. Piso</label>
              <input 
                list="lista-pisos"
                value={formPiso} 
                onChange={(e) => handlePisoChange(e.target.value)} 
                disabled={!formPabellon} 
                placeholder={formPabellon ? "Ej: 1 o seleccione..." : "Primero escriba el Pabellón"}
                required 
                className="bg-gray-50 px-5 py-4 rounded-2xl border border-gray-200 outline-none font-bold disabled:opacity-50 placeholder-gray-400 focus:border-[#0456b3] transition-colors"
              />
              <datalist id="lista-pisos">
                {pisosDisponibles.map(p => <option key={p.id} value={p.nombre} />)}
              </datalist>
            </div>
          </div>

          <hr className="my-4 border-gray-100" />

          {/* 5. NOMBRE DEL NUEVO AMBIENTE */}
          <div className="flex flex-col gap-2 mt-2">
            <label className="font-black text-[#132238] text-lg uppercase text-center tracking-wide">Nombre del Nuevo Ambiente</label>
            <input 
              type="text" 
              value={nuevoAmbiente} 
              onChange={(e) => setNuevoAmbiente(e.target.value.toUpperCase())} 
              disabled={!formPiso}
              required
              placeholder="Ej: LABORATORIO DE CÓMPUTO 101" 
              className="bg-gray-50 px-5 py-5 rounded-2xl border border-gray-200 outline-none font-black text-center text-xl text-[#0456b3] disabled:opacity-50 focus:border-[#0456b3] transition-colors shadow-inner"
            />
          </div>

          <button 
            type="submit" 
            disabled={!formPiso || !nuevoAmbiente}
            className="mt-6 bg-[#87b2e8] hover:bg-[#0456b3] text-white px-8 py-4 rounded-[20px] font-black text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            GUARDAR AMBIENTE
          </button>
        </form>
      </div>
    );
  }

 
  if (vistaInfra === "zonal") {
    return (
      <div className="w-full">
        <button onClick={() => setVistaInfra("menu")} className="mb-8 text-[#7184a3] font-black hover:text-[#132238] transition-colors">
          ← VOLVER AL MENÚ
        </button>
        <p className="uppercase text-sm tracking-[6px] text-gray-400 font-bold mb-2">Gestión de zonales</p>
        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">ZONALES</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {zonales?.map((zonal) => (
            <div
              key={zonal.id}
              onClick={() => { setSedeSeleccionada(zonal); setVistaInfra("sedes"); }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#eef5ff] flex items-center justify-center mb-8">
                <FaBuilding className="text-2xl text-[#0456b3]" />
              </div>
              <h2 className="text-3xl font-black italic text-[#132238]">{zonal.nombre}</h2>
              <p className="mt-3 text-[#0456b3] font-black text-sm tracking-[2px] uppercase">Ver sedes</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDERIZADO 3: VISTA SEDES
  // ==========================================
  if (vistaInfra === "sedes") {
    // Si entró directo del menú, usa la lista global. Si vino de Zonal, usa las sedes de esa Zonal.
    const listaSedes = sedeSeleccionada ? sedeSeleccionada.sedes : sedes;

    return (
      <div className="w-full">
        <button onClick={() => setVistaInfra(sedeSeleccionada ? "zonal" : "menu")} className="mb-8 text-[#7184a3] font-black hover:text-[#132238] transition-colors">
          ← VOLVER {sedeSeleccionada ? "A ZONALES" : "AL MENÚ"}
        </button>
        <p className="uppercase text-sm tracking-[6px] text-gray-400 font-bold mb-2">Gestión de sedes</p>
        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {sedeSeleccionada ? sedeSeleccionada.nombre : "SEDES GLOBALES"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {listaSedes?.map((sede) => (
            <div
              key={sede.id}
              onClick={() => { setPabellonSeleccionado(sede); setVistaInfra("pabellones"); }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <h2 className="text-3xl font-black italic text-[#132238]">{sede.nombre}</h2>
              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">Click para entrar</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDERIZADO 4: VISTA PABELLONES
  // ==========================================
  if (vistaInfra === "pabellones") {
    return (
      <div className="w-full">
        <button onClick={() => setVistaInfra(pabellonSeleccionado ? "sedes" : "menu")} className="mb-8 text-[#7184a3] font-black hover:text-[#132238] transition-colors">
          ← VOLVER {pabellonSeleccionado ? "A SEDES" : "AL MENÚ"}
        </button>
        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {pabellonSeleccionado ? pabellonSeleccionado.nombre : "PABELLONES GLOBALES"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {pabellonSeleccionado?.pabellones?.map((pabellon) => (
            <div
              key={pabellon.id}
              onClick={() => { setPisoSeleccionado(pabellon); setVistaInfra("pisos"); }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <h2 className="text-3xl font-black italic text-[#132238]">{pabellon.nombre}</h2>
              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">Click para entrar</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDERIZADO 5: VISTA PISOS
  // ==========================================
  if (vistaInfra === "pisos") {
    return (
      <div className="w-full">
        <button onClick={() => setVistaInfra(pisoSeleccionado ? "pabellones" : "menu")} className="mb-8 text-[#7184a3] font-black hover:text-[#132238] transition-colors">
          ← VOLVER {pisoSeleccionado ? "A PABELLONES" : "AL MENÚ"}
        </button>
        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {pisoSeleccionado ? pisoSeleccionado.nombre : "PISOS GLOBALES"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {pisoSeleccionado?.pisos?.map((piso) => (
            <div
              key={piso.id}
              onClick={() => { setSedeFiltro(piso); setVistaInfra("ambientes"); }}
              className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <h2 className="text-3xl font-black italic text-[#132238]">{piso.nombre}</h2>
              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">Click para entrar</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDERIZADO 6: VISTA AMBIENTES
  // ==========================================
  if (vistaInfra === "ambientes") {
    return (
      <div className="w-full">
        <button onClick={() => setVistaInfra(sedeFiltro ? "pisos" : "menu")} className="mb-8 text-[#7184a3] font-black hover:text-[#132238] transition-colors">
          ← VOLVER {sedeFiltro ? "A PISOS" : "AL MENÚ"}
        </button>
        <h1 className="text-3xl lg:text-5xl font-black italic text-[#132238] mb-10">
          {sedeFiltro ? sedeFiltro.nombre : "AMBIENTES GLOBALES"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {sedeFiltro?.ambientes?.map((ambiente) => (
            <div key={ambiente.id} className="bg-white rounded-[35px] p-8 shadow-md hover:scale-105 transition-all cursor-pointer">
              <h2 className="text-3xl font-black italic text-[#132238]">{ambiente.nombre}</h2>
              <p className="mt-3 text-[#8a9aba] font-black text-sm uppercase">Ambiente registrado</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Vista de fallback (seguridad por si el estado se rompe)
  return <div>No se encontró la vista</div>;
}