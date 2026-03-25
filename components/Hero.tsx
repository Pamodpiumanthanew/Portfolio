import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="about" className="min-h-[90vh] flex flex-col justify-center py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <h2 className="text-secondary font-bold tracking-wider uppercase mb-4 text-sm md:text-base">Software Engineering Undergraduate</h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm <span className="gradient-text">Pamod Piumantha</span>
          </h1>
          <p className="text-xl text-foreground/80 mb-10 leading-relaxed max-w-2xl">
            A motivated full-stack web developer with hands-on experience in building interactive web applications and database management. I love transforming complex problems into elegant, minimalist, and modern solutions.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="#projects" className="px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-primary/25">
              View My Work <ArrowRight size={18} />
            </Link>
            <Link href="#contact" className="px-8 py-4 rounded-full glass-panel hover:bg-foreground/5 transition-all hover:scale-105 font-medium flex items-center gap-2">
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
