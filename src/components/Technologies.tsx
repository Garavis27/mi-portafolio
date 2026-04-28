import Image from "next/image";

const technologies = [
  { name: "C#", type: "Lenguaje", logo: "/csharp_plain_logo_icon_146577.webp" },
  { name: "Next.js", type: "Framework", logo: "/next-js.svg" },
  { name: "React", type: "Frontend", logo: "/React-icon.svg.png" },
  { name: "Angular", type: "Framework", logo: "/angular-icon.webp" },
  { name: "TypeScript", type: "Lenguaje", logo: "/Typescript_logo_2020.svg.png" },
  { name: "JavaScript", type: "Lenguaje", logo: "/JavaScript-logo.png" },
  { name: "Java", type: "Lenguaje", logo: "/5968282.png" },
  { name: "C++", type: "Lenguaje", logo: "/ISO_C++_Logo.svg.png" },
  { name: "Node.js", type: "Backend", logo: "/1174935.webp" },
  { name: "PHP", type: "Lenguaje", logo: "/PHP-logo.svg.png" },
  { name: "Laravel", type: "Backend", logo: "/Laravel.svg.png" },
  { name: "Supabase", type: "BaaS", logo: "/supabase.webp" },
  { name: "Firebase", type: "BaaS", logo: "/firebase_icon-logo_brandlogos.net_tcvck-512x646.png" },
  { name: "SQL Server", type: "Database", logo: "/microsoft-sql-server.png" },
  { name: "MySQL", type: "Database", logo: "/MySQL-logo.png" },
  { name: "Prisma", type: "ORM", logo: "/prisma-orm.jpg" },
  { name: "Tailwind CSS", type: "Estilos", logo: "/Tailwind_CSS_Logo.svg.png" },
  { name: "Bootstrap", type: "Estilos", logo: "/Bootstrap_logo.svg.png" },
  { name: "Git", type: "Version Control", logo: "/Git_icon.svg.png" },
  { name: "Docker", type: "DevOps", logo: "/docker_mark-logo_brandlogos.net_yetav.png" },
  { name: "Vercel", type: "Despliegue", logo: "/icon.webp" },
  { name: "Cloudinary", type: "Media API", logo: "/cloudinary-icon-hz05evx1htrghud89kpab4.webp" },
  { name: "PowerBI", type: "Analítica", logo: "/New_Power_BI_Logo.svg.png" }
];

export default function Technologies() {
  return (
    <section id="habilidades" className="py-24 relative bg-slate-50 border-y border-slate-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Habilidades</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Tecnologías y Herramientas</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Stack tecnológico con el que he construido desde plataformas de streaming y sistemas POS, hasta herramientas analíticas y E-commerce.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center bg-white border border-slate-200 w-32 h-32 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1 p-3"
            >
              <div className="relative w-12 h-12 mb-3 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300">
                <Image
                  src={tech.logo}
                  alt={tech.name}
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <span className="text-slate-900 font-bold text-sm text-center leading-tight">{tech.name}</span>
              <span className="text-[9px] uppercase font-semibold text-slate-400 tracking-wider mt-1 text-center group-hover:text-emerald-500 transition-colors">{tech.type}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
