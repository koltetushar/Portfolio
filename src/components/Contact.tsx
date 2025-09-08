import { Mail, MapPin, GraduationCap } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to discuss data projects, opportunities, or just share insights
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Contact Information */}
            <div className="space-y-8 animate-fade-up">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-accent/20 rounded-xl">
                  <Mail className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Email</h3>
                  <a
                    href="mailto:contact@tusharkolte.com"
                    className="text-lg text-muted-foreground hover:text-foreground transition-colors"
                  >
                    contact@tusharkolte.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-accent/20 rounded-xl">
                  <MapPin className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Location</h3>
                  <p className="text-lg text-muted-foreground">
                    Ahmedabad, Gujarat, India
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-accent/20 rounded-xl">
                  <GraduationCap className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Education</h3>
                  <p className="text-lg text-muted-foreground">
                    B.E. Computer Engineering — VGEC, Ahmedabad
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-card rounded-2xl p-8 shadow-card animate-fade-up">
              <h3 className="text-2xl font-bold mb-4">Ready to collaborate?</h3>
              <p className="text-muted-foreground mb-6">
                Whether you're looking for a data engineering solution, want to discuss 
                a project, or simply share insights about the data ecosystem, I'd love to hear from you.
              </p>
              <a
                href="mailto:contact@tusharkolte.com"
                className="inline-flex items-center justify-center w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:scale-105"
              >
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;