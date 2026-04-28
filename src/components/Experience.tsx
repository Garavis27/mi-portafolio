"use client";

import ScrollReveal from "./ScrollReveal";

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 relative bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Trayectoria</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Experiencia y Educación</h3>
        </div>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-emerald-300 before:to-transparent">
          
          {/* Experience Item 1 */}
          <ScrollReveal delay={0} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-emerald-500 bg-white text-emerald-600 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-500 group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" x2="12" y1="22.08" y2="12"/></svg>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-colors shadow-sm hover:shadow-md">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-slate-900 text-lg">Semillero de Investigación</h3>
              </div>
              <p className="text-emerald-600 font-semibold mb-3">Universidad Popular del Cesar | Valledupar</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Desarrollo de aplicación de escritorio en C# para el análisis masivo de datos moleculares, calculando propiedades electrónicas como LUMO, HOMO, y energía de orbitales, optimizando el trabajo del Grupo de Espectroscopia y Óptica.
              </p>
            </div>
          </ScrollReveal>

          {/* Experience Item 2 */}
          <ScrollReveal delay={200} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-emerald-500 bg-white text-emerald-600 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-500 group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-colors shadow-sm hover:shadow-md">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-slate-900 text-lg">Consultor y Organizador</h3>
              </div>
              <p className="text-emerald-600 font-semibold mb-3">IX Encuentro Regional de Ciencias Físicas</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Creación e implementación de un aplicativo especializado para la toma y control de asistencia de los participantes del evento mediante lectura dinámica de códigos QR.
              </p>
            </div>
          </ScrollReveal>

          {/* Experience Item 3 */}
          <ScrollReveal delay={200} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-emerald-500 bg-white text-emerald-600 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-500 group-hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-colors shadow-sm hover:shadow-md">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-slate-900 text-lg">Gestor Plataforma "Cuéntame"</h3>
              </div>
              <p className="text-emerald-600 font-semibold mb-3">ICBF | Remoto</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Gestión, organización y cargue estructurado de documentos de beneficiarios en diferentes programas de apoyo. Veeduría de la correcta organización del proyecto.
              </p>
            </div>
          </ScrollReveal>

          {/* Education Item */}
          <ScrollReveal delay={200} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-500 group-hover:scale-110 group-hover:border-slate-400 group-hover:text-slate-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl border border-slate-200 hover:border-slate-300 transition-colors shadow-sm hover:shadow-md">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Educación y Certificaciones</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-emerald-600 text-sm">Universidad Popular del Cesar</p>
                  <p className="text-slate-600 text-xs">Ingeniería de Sistemas (Actual)</p>
                </div>
                <div>
                  <p className="font-semibold text-emerald-600 text-sm">Certificaciones Destacadas</p>
                  <ul className="text-slate-600 text-xs list-disc list-inside space-y-1 mt-1">
                    <li>Microsoft AI - Creación de Bots Inteligentes</li>
                    <li>Fortinet NSE 1 - Network Security</li>
                    <li>LinkedIn Learning: Full Stack, Angular, Bases de Datos</li>
                    <li>LinkedIn Learning: Big Data y DevOps</li>
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
