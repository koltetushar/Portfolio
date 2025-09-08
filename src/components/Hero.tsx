import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import avatarImage from "@/assets/avatar.svg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12">
      <div className="container mx-auto px-6 text-center">
        <div className="animate-fade-up">
          {/* Monogram */}
          <div className="mb-8 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-foreground text-background flex items-center justify-center shadow-card border border-border animate-fade-up hover:scale-110 transition-all duration-500 hover:rotate-12 hover:shadow-lg">
              <span className="text-4xl font-black tracking-tighter animate-pulse" aria-label="Tushar Kolte initials">
                TK
              </span>
            </div>
          </div>

          {/* Name */}
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-4 leading-none">
            Tushar Kolte
          </h1>

          {/* Role */}
          <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-6">
            Data Engineer
          </h2>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-3xl mx-auto font-medium">
            Building reliable data pipelines, visual stories, and actionable analytics.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-105"
            >
              See Projects
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('blog')}
              className="px-8 py-4 text-lg font-semibold border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-200"
            >
              Read My Blog
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ArrowDown className="w-6 h-6 mx-auto text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;