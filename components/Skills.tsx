const skillCategories = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "PHP", "Java", "Python"],
  },
  {
    title: "Database & Tools",
    skills: ["MySQL", "PostgreSQL", "SQLite", "Prisma ORM", "Git", "GitHub"],
  },
  {
    title: "Concepts",
    skills: ["OOP", "SDLC", "REST APIs", "Database Design", "System Architecture"],
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-foreground/[0.02]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="gradient-text">Skills</span></h2>
          <div className="h-1 w-20 bg-primary rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-panel p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl font-bold mb-6 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-4 py-2 rounded-xl bg-background border border-foreground/10 text-sm font-medium shadow-sm transition-colors hover:border-primary/50 text-foreground/80">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
