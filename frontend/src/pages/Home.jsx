import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { 
  Users, UserCheck, Briefcase, Package, Calendar, Car, ShieldCheck, Siren,
  Menu, X, ChevronDown, ArrowRight, FileText, MapPin, Mail, Clock, LogIn,
  MessageCircle, AlertCircle, Building2, AlertTriangle, BoxesIcon, Flame, Wrench, Shield
} from 'lucide-react';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMobileMenu, setActiveMobileMenu] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleMobileMenu = (menu) => {
    setActiveMobileMenu(activeMobileMenu === menu ? null : menu);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      alert("¡Enviado! Correo enviado satisfactoriamente.");
      e.target.reset();
      setIsSubmitting(false);
    }, 1500);
  };

  const modulos = [
    { id: 1, titulo: "Acceso de Visitas", icon: <Users size={36} />, link: "/visitas/login" },
    { id: 2, titulo: "Acceso de Proveedores", icon: <Building2 size={36} />, link: "/proveedores/login" },
    { id: 3, titulo: "Gestión de Incidentes", icon: <AlertTriangle size={36} />, link: "/incidencia/login" },
    { id: 4, titulo: "Gestión de Inventarios", icon: <BoxesIcon size={36} />, link: "/inventario/login" },
    { id: 5, titulo: "Control de Extintores", icon: <Flame size={36} />, link: "/extintor/login" },
    { id: 6, titulo: "Gestión de Mantenimiento", icon: <Wrench size={36} />, link: "/mantenimiento/login" },
    { id: 7, titulo: "Gestión de Riesgo", icon: <Shield size={36} />, link: "/riesgo/login" },
    { id: 8, titulo: "Gestión de Sismo", icon: <AlertCircle size={36} />, link: "/sismos/login" },
  ];

  const normativas = [
    { title: "Normativa Corporativa Seguridad", url: "https://ipsoftperu.com/usil/documentos/normativas%20de%20seguridad/20130613_Normativa_Corporativa_de_Seguridad.pdf" },
    { title: "Acta entrega normativas TDP", url: "#" },
    { title: "Politica Global Seguridad", url: "#" },
    { title: "Reglamento Control Acceso", url: "#" },
    { title: "Reglamento Gestión Activos", url: "#" },
    { title: "Reglamento Seguridad Fisica", url: "#" },
    { title: "Reglamento Seguridad Personas", url: "#" },
    { title: "Guia obligaciones seguridad", url: "#" }
  ];

  const evacuacion = ["LOCAL 01 VF", "LOCAL 02 VF", "LOCAL 03 VF", "LOCAL 04 VF"];
  const extintores = ["LOCAL 01", "LOCAL 02", "LOCAL 03", "LOCAL 04"];

  const renderPdfCard = (title, url = "#") => (
    <a href={url} target="_blank" rel="noreferrer" className="block group h-full">
      <div className="border rounded-lg p-3 md:p-4 h-full shadow hover:shadow-lg transition-shadow bg-white flex flex-col items-center justify-center text-center">
        <div className="mb-2 text-blue-600">
          <FileText size={28} />
        </div>
        <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors text-[10px] md:text-xs">
          {title}
        </span>
      </div>
    </a>
  );

  return (
    <div className="bg-white font-sans flex flex-col min-h-screen overflow-x-hidden relative">
      
      {/* Navbar del comienzo en Desktop */}
      <nav className="w-full bg-[#3a48da] text-white shadow-md relative z-40">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center px-6 md:px-12 py-4">
          
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-3">
              <img src="iconos/logoUSIL.png" alt="Logo USIL" className="h-[40px] md:h-[60px] w-auto object-contain bg-blue rounded p-1" />
            </a>
          </div>

          <button 
            className="md:hidden text-white focus:outline-none p-2 border border-white/30 rounded"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="hidden md:block">
            <ul className="flex items-center gap-10 text-xs font-bold tracking-wide">
              
              <li className="relative group py-4">
                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-200 transition">
                  NOSOTROS <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                </div>
                <div className="absolute top-full left-0 w-64 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="bg-white rounded-lg shadow-xl border-t-4 border-[#263398] overflow-hidden">
                    <a href="https://usil.edu.pe/nosotros/mision-vision/" target="_blank" rel="noreferrer" className="block px-4 py-3 hover:bg-gray-50 transition text-left">
                      <div className="text-[#3a48da] font-bold text-sm mb-1">Propósito, misión y visión</div>
                      <div className="text-gray-500 font-normal text-[11px] leading-tight">Conoce nuestro compromiso, valores e idearios</div>
                    </a>
                  </div>
                </div>
              </li>

              <li className="relative group py-4">
                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-200 transition">
                  NORMATIVAS <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="bg-gray-100 rounded-sm shadow-2xl border-t-4 border-[#263398] p-8 text-left">
                    <h5 className="font-bold text-[#3a48da] text-sm mb-4 border-b border-gray-300 pb-2">NORMATIVAS</h5>
                    <div className="grid grid-cols-4 gap-4">
                      {normativas.map((pdf, idx) => <React.Fragment key={idx}>{renderPdfCard(pdf.title, pdf.url)}</React.Fragment>)}
                    </div>
                  </div>
                </div>
              </li>

              <li className="relative group py-4">
                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-200 transition">
                  PLANOS EVACUACION <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="bg-gray-100 rounded-sm shadow-2xl border-t-4 border-[#263398] p-8 text-left">
                    <h5 className="font-bold text-[#3a48da] text-sm mb-4 border-b border-gray-300 pb-2">PLANOS DE EVACUACIÓN</h5>
                    <div className="grid grid-cols-4 gap-4">
                      {evacuacion.map((item, idx) => <React.Fragment key={idx}>{renderPdfCard(`PLANOS DE EVACUACION ${item}`)}</React.Fragment>)}
                    </div>
                  </div>
                </div>
              </li>

              <li className="relative group py-4">
                <div className="flex items-center gap-1 cursor-pointer hover:text-gray-200 transition">
                  PLANOS EXTINTORES <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="bg-gray-100 rounded-sm shadow-2xl border-t-4 border-[#263398] p-8 text-left">
                    <h5 className="font-bold text-[#3a48da] text-sm mb-4 border-b border-gray-300 pb-2">PLANOS DE EXTINTORES</h5>
                    <div className="grid grid-cols-4 gap-4">
                      {extintores.map((item, idx) => <React.Fragment key={idx}>{renderPdfCard(`PLANOS EXTINTORES ${item}`)}</React.Fragment>)}
                    </div>
                  </div>
                </div>
              </li>

              <li>
                <Link 
                  to="/administracion"
                  className="bg-[#263398] hover:bg-[#1a237e] transition text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg"
                >
                  <LogIn size={16} /> ADMINISTRACIÓN
                </Link>
              </li>
              
              <li>
                <a href="https://www.youtube.com/watch?v=rk0Zz16yISg" target="_blank" rel="noreferrer" className="bg-[#263398] hover:bg-[#1a237e] transition text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg">
                  <ArrowRight size={16} /> VIDEOS SEGURIDAD
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Navbar en hamburguesa mobile*/}
      <div className={`fixed inset-0 bg-[#263398] z-50 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden flex flex-col`}>
        <div className="flex justify-between items-center p-6 border-b border-white/20">
          <div className="bg-blue p-1.5 rounded">
            <img src="iconos/logoUSIL.png" alt="Logo USIL" className="h-[30px] object-contain" />
          </div>
          <button onClick={() => setIsMenuOpen(false)} className="text-white border border-white/30 p-2 rounded hover:bg-white/10 transition">
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 text-white">
          <div className="border-b border-white/10">
            <button onClick={() => toggleMobileMenu('nosotros')} className="w-full flex justify-between items-center py-4 text-sm font-bold tracking-wide uppercase">
              Nosotros <ChevronDown size={18} className={`transform transition-transform ${activeMobileMenu === 'nosotros' ? 'rotate-180' : ''}`} />
            </button>
            {activeMobileMenu === 'nosotros' && (
              <div className="pb-4 pl-2 flex flex-col gap-3">
                <a href="https://usil.edu.pe/nosotros/mision-vision/" className="text-sm text-gray-300 hover:text-white">- Propósito, misión y visión</a>
              </div>
            )}
          </div>

          <div className="border-b border-white/10">
            <button onClick={() => toggleMobileMenu('normativas')} className="w-full flex justify-between items-center py-4 text-sm font-bold tracking-wide uppercase">
              Normativas <ChevronDown size={18} className={`transform transition-transform ${activeMobileMenu === 'normativas' ? 'rotate-180' : ''}`} />
            </button>
            {activeMobileMenu === 'normativas' && (
              <div className="pb-4 pl-2 flex flex-col gap-3">
                {normativas.map((n, i) => (
                  <a key={i} href={n.url} className="text-[12px] text-gray-300 hover:text-white leading-tight flex items-start gap-2">
                    <FileText size={14} className="mt-0.5 shrink-0" /> {n.title}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="border-b border-white/10">
            <button onClick={() => toggleMobileMenu('evacuacion')} className="w-full flex justify-between items-center py-4 text-sm font-bold tracking-wide uppercase">
              Planos Evacuacion <ChevronDown size={18} className={`transform transition-transform ${activeMobileMenu === 'evacuacion' ? 'rotate-180' : ''}`} />
            </button>
            {activeMobileMenu === 'evacuacion' && (
              <div className="pb-4 pl-2 flex flex-col gap-3">
                {evacuacion.map((e, i) => (
                  <a key={i} href="#" className="text-[12px] text-gray-300 hover:text-white flex items-center gap-2">
                    <FileText size={14} /> Planos {e}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="border-b border-white/10 mb-6">
            <button onClick={() => toggleMobileMenu('extintores')} className="w-full flex justify-between items-center py-4 text-sm font-bold tracking-wide uppercase">
              Planos Extintores <ChevronDown size={18} className={`transform transition-transform ${activeMobileMenu === 'extintores' ? 'rotate-180' : ''}`} />
            </button>
            {activeMobileMenu === 'extintores' && (
              <div className="pb-4 pl-2 flex flex-col gap-3">
                {extintores.map((e, i) => (
                  <a key={i} href="#" className="text-[12px] text-gray-300 hover:text-white flex items-center gap-2">
                    <FileText size={14} /> Planos {e}
                  </a>
                ))}
              </div>
            )}
          </div>

          <Link 
            to="/administracion"
            onClick={() => setIsMenuOpen(false)}
            className="bg-[#1a237e] text-white py-3 rounded-full flex items-center justify-center gap-2 shadow-lg w-full font-bold text-sm mb-3 hover:bg-[#0d1b6d] transition"
          >
            <LogIn size={16} /> ADMINISTRACIÓN
          </Link>

          <a href="https://www.youtube.com/watch?v=rk0Zz16yISg" className="bg-[#1a237e] text-white py-3 rounded-full flex items-center justify-center gap-2 shadow-lg w-full font-bold text-sm hover:bg-[#0d1b6d] transition">
            <ArrowRight size={16} /> VIDEOS SEGURIDAD
          </a>
        </div>
      </div>

      {/* Sección Main */}
      <main className="flex-grow flex flex-col justify-center items-center py-8 md:py-12 px-4 mb-4">
        <div className="text-center mb-8 md:mb-10">
          <h1 className="text-[#3a48da] text-5xl md:text-7xl font-black tracking-tighter mb-2">iCURA</h1>
          <h2 className="text-[#3a48da] text-sm md:text-xl font-bold mb-2">Sistema de Gestión de Seguridad Integral</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 max-w-[1000px] w-full">
          {modulos.map((item) => (
            <a key={item.id} href={item.link} className="group flex flex-col justify-between items-center h-full min-h-[160px] md:min-h-[180px] p-4 md:p-6 border-2 border-[#3a48da] rounded-xl bg-white hover:-translate-y-1 transition-all duration-200 shadow-sm hover:shadow-lg">
              
              <div className="flex-grow flex flex-col justify-center items-center w-full">
                <div className="text-[#3a48da] mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-200">
                  {item.icon}
                </div>
                <h3 className="text-[#3a48da] font-bold text-[13px] md:text-sm text-center leading-tight">
                  {item.titulo}
                </h3>
              </div>
              
              <div className="mt-4 px-4 py-2 w-[90%] md:w-auto text-center rounded-full bg-[#3a48da] text-white text-[9px] md:text-[10px] font-bold group-hover:bg-[#263398] transition-colors uppercase tracking-wide">
                Ir a la Aplicación
              </div>
            </a>
          ))}
        </div>
      </main>

      {/* Seccion del Contacto */}
      <section className="w-full bg-[#3a48da] text-white py-16 px-6">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-center md:justify-between gap-12 px-0 md:px-20">
          
          <div className="flex flex-col justify-start space-y-8 md:w-1/3 pt-4 text-center md:text-left">
            <h3 className="font-bold text-xl mb-2">Contáctanos</h3>
            <div>
              <p className="text-sm font-light mb-1">Central telefónica</p>
              <p className="text-3xl md:text-4xl font-bold">(01) 317-1000</p>
            </div>
            <div>
              <p className="text-sm font-light mb-1">Central admisión</p>
              <p className="text-3xl md:text-4xl font-bold leading-tight">
                (01) 317 - 1050 USIL<br /><span className="text-lg md:text-xl font-normal">anexo: opción 1</span>
              </p>
            </div>
          </div>

          <div className="md:w-1/2 w-full bg-white/10 p-6 md:p-8 rounded-lg shadow-sm border border-white/10">
            <h3 className="font-bold text-lg mb-6 uppercase border-b border-white/20 pb-4 text-center md:text-left">Contáctenos</h3>
            
            <form onSubmit={handleContactSubmit} className="space-y-6" autoComplete="off">
              <div style={{ display: 'none', opacity: 0, visibility: 'hidden' }}>
                <input type="text" name="input_trampa" defaultValue="" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-white mb-1">Nombres</label>
                  <input type="text" name="nombres" required className="w-full bg-transparent border-b border-white/40 text-white outline-none focus:border-white transition-colors pb-1" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-white mb-1">Apellidos</label>
                  <input type="text" name="apellidos" required className="w-full bg-transparent border-b border-white/40 text-white outline-none focus:border-white transition-colors pb-1" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-white mb-1">Email</label>
                  <input type="email" name="email" required className="w-full bg-transparent border-b border-white/40 text-white outline-none focus:border-white transition-colors pb-1" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-white mb-1">Celular</label>
                  <input type="text" name="celular" required className="w-full bg-transparent border-b border-white/40 text-white outline-none focus:border-white transition-colors pb-1" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-white mb-1">Mensaje</label>
                <textarea name="mensaje" required className="w-full bg-transparent border-b border-white/40 text-white outline-none focus:border-white transition-colors resize-none h-12 pt-1"></textarea>
              </div>
              
              <div className="pt-4 flex justify-center md:justify-start">
                <button type="submit" disabled={isSubmitting} className="w-full md:w-auto border border-white bg-transparent hover:bg-white hover:text-[#3a48da] text-white px-8 py-2.5 text-xs font-bold uppercase tracking-wider transition duration-300 rounded-sm disabled:opacity-50">
                  {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#263398] text-white pt-10 pb-24 md:pb-16 border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-8">
            <div className="flex-shrink-0">
              <img src="iconos/logoUSIL.png" alt="Logo USIL" className="h-[50px] md:h-[60px] object-contain bg-blue rounded p-1" />
            </div>
            <div className="flex flex-col space-y-4 text-sm md:text-base font-medium text-center md:text-left opacity-90">
              <div className="flex flex-col md:flex-row gap-4 md:gap-12">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <MapPin size={18} /><span>Sede La Molina: av. La Fontana 550.</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <Mail size={18} /><a href="mailto:atencionalumno@usil.edu.pe" className="hover:underline">atencionalumno@usil.edu.pe</a>
                </div>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start text-xs md:text-sm">
                <Clock size={18} className="shrink-0" /><span>Horario de trabajo: De lunes a viernes, de 9:00 a. m. a 9:00 p. m. Sábados de 9:00 a. m. a 7:00 p. m.</span>
              </div>
            </div>
          </div>
          
          <hr className="border-white/20 mb-6" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
            <div className="text-white/70 text-center md:text-left">Copyright {new Date().getFullYear()} - Universidad San Ignacio de Loyola.</div>
            
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/school/universidad-san-ignacio-de-loyola" target="_blank" rel="noreferrer" className="bg-white/10 text-white w-9 h-9 flex items-center justify-center rounded-md hover:bg-white hover:text-[#263398] transition-colors"><i className="fa-brands fa-linkedin-in text-lg"></i></a>
              <a href="https://www.instagram.com/usil/" target="_blank" rel="noreferrer" className="bg-white/10 text-white w-9 h-9 flex items-center justify-center rounded-md hover:bg-white hover:text-[#263398] transition-colors"><i className="fa-brands fa-instagram text-lg"></i></a>
              <a href="https://www.facebook.com/usil.peru" target="_blank" rel="noreferrer" className="bg-white/10 text-white w-9 h-9 flex items-center justify-center rounded-md hover:bg-white hover:text-[#263398] transition-colors"><i className="fa-brands fa-facebook-f text-lg"></i></a>
              <a href="https://x.com/_USIL" target="_blank" rel="noreferrer" className="bg-white/10 text-white w-9 h-9 flex items-center justify-center rounded-md hover:bg-white hover:text-[#263398] transition-colors"><i className="fa-brands fa-twitter text-lg"></i></a>
              <a href="https://www.youtube.com/user/usil" target="_blank" rel="noreferrer" className="bg-white/10 text-white w-9 h-9 flex items-center justify-center rounded-md hover:bg-white hover:text-[#263398] transition-colors"><i className="fa-brands fa-youtube text-lg"></i></a>
            </div>
          </div>

          <div className="mt-10 block md:hidden w-full">
            <a href="#" className="w-full flex items-center justify-center gap-3 bg-[#3a48da] text-white border border-white/20 py-4 rounded-lg shadow-lg active:scale-95 transition-all">
              <AlertCircle size={24} />
              <div className="flex flex-col leading-tight text-left">
                <span className="text-[10px] font-medium uppercase tracking-widest opacity-80">Quiero ser</span>
                <span className="text-base font-bold uppercase">Brigadista</span>
              </div>
            </a>
          </div>
        </div>
      </footer>

      {/* Botón WhatsApp */}
      <a 
        href="https://wa.me/51998179223?text=%C2%A1Hola!%20Mi%20c%C3%B3digo%20de%20atenci%C3%B3n%20es%201065.%20%C2%A1Me%20interesa%20saber%20m%C3%A1s%20sobre%20las%20carreras%20de%20Pregrado%20de%20USIL!" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 animate-bounce"
      >
        <i className="fa-brands fa-whatsapp text-3xl group-hover:rotate-12 transition-transform"></i>
      </a>

      {/* Botón Brigadista*/}
      <a href="#" className="hidden md:flex fixed bottom-6 left-0 z-50 items-center gap-3 bg-[#3a48da] text-white py-3 px-6 rounded-r-2xl shadow-2xl hover:bg-[#263398] transition-all duration-300 group border border-white/20">
        <AlertCircle size={30} className="group-hover:scale-110 transition-transform" />
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] font-medium uppercase tracking-widest opacity-80">Quiero ser</span>
          <span className="text-sm font-bold uppercase">Brigadista</span>
        </div>
      </a>

    </div>
  );
};

export default Home;