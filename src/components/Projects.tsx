import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "FixMyData",
      subtitle: "Mini EDA & data cleaning tool",
      description: "A lightweight tool to automate data cleaning, visual EDA and transformation reports.",
      tech: ["Python", "Pandas", "Streamlit", "Plotly", "NumPy"],
      outcome: "Faster data profiling for projects.",
      github: "https://github.com/koltetushar/FixMyData"
    },
    {
      title: "Beatify",
      subtitle: "Music ML & Visualization",
      description: "Genre classification + spectrogram visualizer with song-feature recommendations.",
      tech: ["Python", "Librosa", "Plotly", "Scikit-learn", "Flask"],
      outcome: "Interactive visual insights for audio features.",
      github: "https://github.com/koltetushar/beatify"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing data engineering solutions and analytical tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-white border border-border/10 rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105 group animate-fade-up relative z-10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6">
                <div className="mb-3">
                  <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                </div>
                <p className="text-lg text-slate-600 mb-2">
                  {project.subtitle}
                </p>
                <p className="text-slate-700 mb-4">
                  {project.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs border-accent/30 text-accent-foreground/80"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-slate-600 font-medium">
                  ✦ {project.outcome}
                </p>
              </div>

              <Button
                variant="outline"
                asChild
                className="w-full group-hover:bg-accent/5 transition-colors"
              >
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;