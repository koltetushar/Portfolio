import { Code, Database, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Data Foundations",
      icon: <Code className="w-6 h-6" />,
      skills: ["Python", "NumPy", "Pandas", "SQL", "MySQL", "PostgreSQL"],
      description: "Core programming and database skills"
    },
    {
      title: "Big Data & ETL",
      icon: <Database className="w-6 h-6" />,
      skills: ["Apache Spark", "ETL Pipelines", "Data Cleaning", "EDA", "Java"],
      description: "Large-scale data processing and transformation"
    },
    {
      title: "Visualization & Analytics",
      icon: <BarChart3 className="w-6 h-6" />,
      skills: ["Plotly", "Tableau", "Data Visualization", "Analytics", "Reporting"],
      description: "Turning data into compelling visual stories"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for modern data engineering challenges
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-accent/20 rounded-xl mr-4 text-accent-foreground">
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="px-3 py-1 text-sm font-medium bg-accent/10 text-accent-foreground hover:bg-accent/20 transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;