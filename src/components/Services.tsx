import ScrollReveal from "./ScrollReveal";

const services = [
  {
    title: "Desarrollo Web",
    description: "Sistemas modernos y escalables con React y Next.js, enfocados en performance, SEO técnico y experiencia de usuario.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    ),
  },
  {
    title: "Landing Pages",
    description: "Landing pages optimizadas para conversión, con tiempos de carga ultra rápidos, animaciones fluidas y diseño premium.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>
    ),
  },
  {
    title: "Integraciones de Sistemas",
    description: "Conexión de APIs REST, servicios en la nube (Supabase, AWS), automatización de correos e integración de pasarelas de pago.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="m22 13.29-3.33-10a2.1 2.1 0 0 0-2.66-1.3l-10 3.33a2.1 2.1 0 0 0-1.3 2.66l3.33 10a2.1 2.1 0 0 0 2.66 1.3l10-3.33a2.1 2.1 0 0 0 1.3-2.66Z"/><path d="m14 11-4-4"/></svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Servicios de Desarrollo</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900">Ingeniería de software a medida</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Soluciones digitales robustas construidas con las tecnologías más modernas y estándares de la industria para llevar tu proyecto al siguiente nivel.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={index} delay={index * 150} className="h-full">
              <div className="glass-card p-8 h-full group border border-slate-100 hover:border-emerald-200 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
