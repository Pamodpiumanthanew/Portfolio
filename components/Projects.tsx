import { ExternalLink } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "FitBody Gym",
    description: "A highly responsive and visually dynamic promotional website for a modern fitness center. Includes custom animated sections, service showcases, and a seamless contact interface.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    liveUrl: "https://fitbody-swart.vercel.app/",
    githubUrl: "https://github.com/Pamodpiumanthanew/gym_web",
    featured: true,
  },
  {
    title: "Gas Now",
    description: "A real-time LP Gas locator and delivery platform. Features stock monitoring, instant ordering, and delivery logistics.",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Prisma", "PostgreSQL"],
    liveUrl: "https://gasnow-nine.vercel.app/",
    githubUrl: "https://github.com/Pamodpiumanthanew",
    featured: true,
  },
  {
    title: "Deelight Cake Web System",
    description: "An online cake ordering website designed with custom 3D models for enhanced visual visualization. Built with robust product management features.",
    tags: ["HTML", "CSS", "PHP", "MySQL", "Blender 3D"],
    liveUrl: "#",
    githubUrl: "https://github.com/Pamodpiumanthanew",
    featured: false,
  },
  {
    title: "TrackItBack",
    description: "A secure lost and found web application with role-based access control, item reporting, and admin management.",
    tags: ["React", "Node.js", "MySQL"],
    liveUrl: "#",
    githubUrl: "https://github.com/Pamodpiumanthanew",
    featured: false,
  },
  {
    title: "Deelight Cake Standalone",
    description: "A Java-based Point of Sale system integrating OOP concepts for modularity and MySQL for robust database interaction.",
    tags: ["Java", "OOP", "MySQL", "NetBeans"],
    liveUrl: "#",
    githubUrl: "https://github.com/Pamodpiumanthanew",
    featured: false,
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className={`glass-panel rounded-3xl p-8 flex flex-col h-full hover:shadow-[0_0_30px_rgba(var(--primary),0.15)] transition-all duration-300 ${project.featured ? 'md:col-span-2 md:flex-row gap-8' : ''}`}>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <div className="flex gap-3">
                      {project.githubUrl !== "#" && (
                        <Link href={project.githubUrl} target="_blank" className="text-foreground/60 hover:text-primary transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                        </Link>
                      )}
                      {project.liveUrl !== "#" && (
                        <Link href={project.liveUrl} target="_blank" className="text-foreground/60 hover:text-primary transition-colors">
                          <ExternalLink size={22} />
                        </Link>
                      )}
                    </div>
                  </div>
                  <p className="text-foreground/70 mb-8 leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
