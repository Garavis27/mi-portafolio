import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    title: "SION (Vitalis)",
    description: "Sistema integral de gestión de farmacias con Punto de Venta (POS), control de inventario, y automatización de procesamiento de imágenes con Cloudinary. Desarrollado con Next.js y Supabase.",
    tags: ["Next.js", "Supabase", "Cloudinary", "Tailwind"],
    link: "#",
    linkText: "Próximamente",
    github: "#",
    image: null
  },
  {
    title: "GABOSTREAMING",
    description: "Plataforma administrativa para la distribución y gestión de códigos de verificación de servicios de streaming (Disney+, Prime Video), con extracción automatizada de correos.",
    tags: ["React", "API Integration", "Automation", "Tailwind"],
    link: "https://gabostreaming.vercel.app/",
    github: "#",
    image: "/gabocreen.png"
  },
  {
    title: "App de Gimnasio Power Fitness",
    description: "Aplicación en desarrollo enfocada en la gestión y administración de gimnasios, membresías y control de acceso de usuarios.",
    tags: ["Next.js", "React", "Tailwind", "Full Stack"],
    link: "https://powerfitness-seven.vercel.app/",
    github: "#",
    image: "/powerfitnnesscreen.png"
  },
  {
    title: "El Capo Streaming",
    description: "Plataforma enfocada en servicios de streaming, diseñada con una interfaz de usuario dinámica y responsiva.",
    tags: ["Frontend", "UI/UX", "React"],
    link: "https://elcapostreaming-two.vercel.app/",
    github: "#",
    image: "/elcaposcreen.png"
  },
  {
    title: "Amazing Purple Store",
    description: "Proyecto de comercio electrónico (E-commerce) con catálogo de productos, carrito de compras y proceso de checkout integrado.",
    tags: ["E-commerce", "React", "State Management"],
    link: "https://amazingpurplestore.vercel.app/",
    github: "#",
    image: "/amazingscreec.png"
  },
  {
    title: "NetflixpasswordYainer",
    description: "Herramienta y script especializado para la gestión y control de accesos a cuentas de plataformas de entretenimiento.",
    tags: ["Scripts", "Security", "Tools"],
    link: "https://www.dixflix.net/",
    github: "#",
    image: "/dixflixscreen.png"
  },
  {
    title: "Masa-Resorte",
    description: "Proyecto interactivo de simulación física enfocado en el sistema de masa y resorte, demostrando habilidades lógicas y matemáticas en programación.",
    tags: ["Simulation", "Physics", "Interactive"],
    link: "https://masaresorte.vercel.app/",
    github: "#",
    image: "/masacreend.png"
  }
];

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Portafolio</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900">Proyectos Destacados</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Una selección de mis trabajos más recientes, demostrando mi experiencia en desarrollo frontend, backend y arquitectura de sistemas.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={index * 100} className="h-full">
              <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group border border-slate-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                {/* Imagen del Proyecto */}
                <div className="relative w-full h-52 bg-slate-100 overflow-hidden border-b border-slate-200">
                {project.image ? (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-300"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                  </div>
                )}
              </div>
              
              <div className="p-6 flex-grow flex flex-col bg-white">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-100">
                  <a href={project.github} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    Código
                  </a>
                  <a href={project.link} target={project.link !== "#" ? "_blank" : undefined} rel={project.link !== "#" ? "noopener noreferrer" : undefined} className={`flex items-center gap-2 text-sm font-medium transition-colors ml-auto ${project.link === "#" ? "text-slate-400 cursor-default" : "text-emerald-600 hover:text-emerald-700"}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                    {project.linkText ? project.linkText : "Link"}
                  </a>
                </div>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
