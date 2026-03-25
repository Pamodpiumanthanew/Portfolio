export function Experience() {
  return (
    <section id="experience" className="py-24 bg-foreground/[0.02]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience & <span className="gradient-text">Education</span></h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-primary/30 pl-8 pb-12 ml-4 md:ml-0">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-0 shadow-[0_0_10px_var(--primary)]"></div>
            <div className="glass-panel p-8 rounded-2xl relative group hover:-translate-y-1 transition-transform duration-300">
              <span className="text-sm font-semibold text-primary mb-2 block">2023 - Present</span>
              <h3 className="text-2xl font-bold mb-1">BSc (Hons) in Software Engineering</h3>
              <p className="text-lg text-secondary font-medium mb-4">KIU University - Baththaramulla, Sri Lanka</p>
              <p className="text-foreground/70 leading-relaxed">
                Currently pursuing a degree in Software Engineering, focusing on full-stack web development, database management, Object-Oriented Programming (OOP), and software system design. Consistently building practical projects to apply technical skills in real-world scenarios.
              </p>
            </div>
          </div>

          <div className="relative border-l-2 border-primary/30 pl-8 pb-12 ml-4 md:ml-0">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-0 shadow-[0_0_10px_var(--primary)]"></div>
            <div className="glass-panel p-8 rounded-2xl relative group hover:-translate-y-1 transition-transform duration-300">
              <span className="text-sm font-semibold text-primary mb-2 block">Ongoing</span>
              <h3 className="text-2xl font-bold mb-1">Self-Taught & Certifications</h3>
              <p className="text-lg text-secondary font-medium mb-4">SoloLearn & Various Platforms</p>
              <p className="text-foreground/70 leading-relaxed">
                Completed SoloLearn Python for Beginners. Continuously expanding knowledge in modern frontend frameworks (React, Next.js), backend technologies (Node.js, PHP), and best practices in UI/UX design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
