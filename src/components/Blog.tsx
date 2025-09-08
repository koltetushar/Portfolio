import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Blogs & Exploration</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-border/10 rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-up">
            <div className="text-center">
              <div className="mb-6">
                <FileText className="w-12 h-12 mx-auto text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">Long-form Essays & Explainers</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A collection of long-form essays and explainers on data, tech, economics, history, and ideas I'm curious about. Think of it as my space for research, storytelling, and breaking down complex topics into clear takeaways.
                </p>
              </div>
              <Button
                variant="outline"
                disabled
                className="cursor-not-allowed"
              >
                Coming Soon
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;