const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">About Me</h2>
          
          <div className="space-y-8">
            <p className="text-xl md:text-2xl leading-relaxed text-foreground/90">
              Data Engineer from Ahmedabad, crafting reliable pipelines and translating raw datasets into meaningful insights. Skilled across ETL, big data, and visualization — with a focus on clarity, precision, and impact.
            </p>
            
            <div className="border-l-4 border-accent pl-8 py-4 bg-accent/5 rounded-r-lg">
              <p className="text-lg md:text-xl italic text-muted-foreground font-medium">
                "Data is the new oil, but insights are the refined fuel that drives innovation."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;