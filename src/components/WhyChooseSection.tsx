import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Experts certifiés en IA et automatisation",
  "Solutions sur-mesure pour TPE/PME/ETI/Grands Comptes",
  "+20 projets livrés en France & DOM",
  "Suivi et accompagnement humain personnalisé",
];

export const WhyChooseSection = () => {
  return (
    <section
      id="whychoose"
      className="py-24 px-4 bg-gradient-to-br from-primary/5 via-background to-accent/5"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">ELPIU</span> : qui nous sommes et
            pourquoi nous choisir
          </h2>
          <p className="text-xl text-muted-foreground">
            ELPIU est l’agence IA dédiée aux entreprises de La Réunion. Nous
            créons des agents intelligents, avatars IA et automatisations
            sur-mesure pour faire gagner du temps et améliorer la performance
            des entreprises locales.
          </p>{" "}
          <br></br>
          <p className="text-xl text-muted-foreground">
            L'excellence au service de votre transformation digitale
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <p className="text-lg font-medium text-foreground pt-1.5">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
