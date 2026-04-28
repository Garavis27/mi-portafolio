import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden bg-slate-50">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-100/50 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-slate-900">
            Alex Garavis
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-slate-800 mb-6">
            Ingeniero de Sistemas <span className="text-emerald-500 font-bold">|</span> 
          </h2>
          
          <p className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed">
            Apasionado por el análisis y solución de problemas en corto tiempo. Especializado en desarrollo Full Stack y creación de aplicaciones robustas para análisis de grandes volúmenes de datos y gestión de plataformas, siempre dedicado al 100% en cada proyecto laboral.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a href="/CV_AlexGaravis_Clean_2026.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3 rounded-md bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all active:scale-95 text-center shadow-lg shadow-emerald-500/20">
              Ver Currículum
            </a>
            <div className="flex items-center gap-4 text-slate-600">
              {/* GitHub */}
              <a href="https://github.com/Garavis27" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/alex-manuel-garavis-gonzalez-6a7b3323a" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right side - Distinct layout from the reference */}
        <div className="relative mx-auto lg:ml-auto lg:mr-0 w-full max-w-md aspect-[4/5] bg-emerald-50 rounded-2xl overflow-hidden shadow-xl border border-emerald-100 flex items-center justify-center group">
          {/* Subtle grid background to make it look "techy" instead of just a blue box */}
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <Image
            src="/perfil.jpeg"
            alt="Alex Garavis"
            fill
            className="object-cover object-top z-10 group-hover:scale-105 transition-transform duration-500"
            priority
          />
          
          {/* Tech stack badge */}
          <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg flex justify-between items-center border border-emerald-50">
            <div>
              <p className="font-bold text-slate-900 text-sm">Full Stack & Analítica</p>
              <div className="flex flex-wrap gap-2 mt-1">
                <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-semibold">C#</span>
                <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-semibold">React / Next</span>
                <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-semibold">SQL</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
