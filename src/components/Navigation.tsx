"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200 bg-white/90">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="#inicio" className="text-xl font-extrabold tracking-tighter text-slate-900 flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          Alex<span className="text-emerald-600 font-bold ml-1">Garavis</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600 uppercase tracking-wide">
          <Link href="#inicio" className="hover:text-emerald-600 transition-colors">Inicio</Link>
          <Link href="#habilidades" className="hover:text-emerald-600 transition-colors">Habilidades</Link>
          <Link href="#servicios" className="hover:text-emerald-600 transition-colors">Servicios</Link>
          <Link href="#experiencia" className="hover:text-emerald-600 transition-colors">Experiencia</Link>
          <Link href="#proyectos" className="hover:text-emerald-600 transition-colors">Proyectos</Link>
          <Link href="#contacto" className="hover:text-emerald-600 transition-colors">Contacto</Link>
        </div>
        <Link 
          href="#contacto" 
          className="hidden md:inline-flex items-center justify-center rounded-full border border-emerald-200 text-emerald-600 bg-white px-5 py-2 text-sm font-semibold hover:bg-emerald-50 transition-all active:scale-95 shadow-sm"
        >
          CONTACTAR
        </Link>
        
        {/* Mobile menu button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-600 p-2 focus:outline-none transition-transform active:scale-90"
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-b border-slate-200 shadow-lg ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-transparent shadow-none'}`}
      >
        <div className="px-6 py-4 flex flex-col gap-4 text-center">
          <Link href="#inicio" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-emerald-600 font-semibold uppercase tracking-wide py-2">Inicio</Link>
          <Link href="#habilidades" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-emerald-600 font-semibold uppercase tracking-wide py-2">Habilidades</Link>
          <Link href="#servicios" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-emerald-600 font-semibold uppercase tracking-wide py-2">Servicios</Link>
          <Link href="#experiencia" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-emerald-600 font-semibold uppercase tracking-wide py-2">Experiencia</Link>
          <Link href="#proyectos" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-emerald-600 font-semibold uppercase tracking-wide py-2">Proyectos</Link>
          <Link href="#contacto" onClick={() => setIsOpen(false)} className="text-slate-600 hover:text-emerald-600 font-semibold uppercase tracking-wide py-2">Contacto</Link>
        </div>
      </div>
    </nav>
  );
}
