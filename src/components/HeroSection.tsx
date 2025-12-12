/*import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 animate-scale-in">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">
              Votre partenaire en Intelligence Artificielle
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Automatisez ce qui freine,
            </span>
            <br />
            <span className="text-foreground">accélérez ce qui compte.</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Agents IA, automatisations, Big Data & technologies immersives
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
              onClick={() =>
                window.open("https://calendly.com/elpiu-ai/30min", "_blank")
              }
            >
              Prendre rendez-vous
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg rounded-xl border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5"
              onClick={() =>
                document
                  .getElementById("expertises")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Découvrir nos offres
            </Button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>+20 projets livrés</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Experts certifiés</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>France & DOM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};*/

/*import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Briefcase, Mail } from "lucide-react";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const scrollToContactForm = () => {
  console.log("Défilement vers le formulaire de contact...");
  document
    .getElementById("contact-form-section")
    ?.scrollIntoView({ behavior: "smooth" });
};

const navItems = [
  {
    name: "Offres",
    action: () =>
      document
        .getElementById("expertises")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    name: "Prenez rendez-vous",
    action: () =>
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    name: "Contact",

    action: () => {
      window.location.href = "mailto:contact@elpiu.ai";
    },
  },
  {
    name: "À propos",
    action: () =>
      document
        .getElementById("whychoose")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
];
export const HeroSection = () => {
  return (
    <section
      id="top"
      className="relative min-h-[90vh] overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background"
    >
      <header className="fixed top-0 z-50 w-full border-b border-primary/10 bg-background/80 backdrop-blur-md h-16">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div
            className="p-1 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={scrollToTop}
          >
            <h2 className="text-xl font-extrabold text-foreground tracking-tight flex items-center gap-1">
              <Sparkles className="inline w-5 h-5 text-primary" />
              Elpiu
            </h2>
          </div>

          <nav className="flex items-center space-x-6">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                onClick={item.action}
                className="text-foreground/70 hover:text-primary transition-colors text-base font-medium"
              >
                {item.name}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="flex items-center justify-center relative z-10 w-full pt-16 min-h-[inherit]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 animate-scale-in">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">
                Votre partenaire en Intelligence Artificielle
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Automatisez ce qui freine,
              </span>
              <br />
              <span className="text-foreground">accélérez ce qui compte.</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Agents IA, automatisations, Big Data & technologies immersives
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                size="lg"
                className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
                onClick={() =>
                  window.open("https://calendly.com/elpiu-ai/30min", "_blank")
                }
              >
                Prendre rendez-vous
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 text-lg rounded-xl border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5"
                onClick={() =>
                  document
                    .getElementById("expertises")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Découvrir nos offres
              </Button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>+20 projets livrés</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Experts certifiés</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>France & DOM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};*/

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Briefcase, Mail } from "lucide-react";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const navItems = [
  {
    name: "Offres",
    action: () =>
      document
        .getElementById("expertises")
        ?.scrollIntoView({ behavior: "smooth" }),
  },
  {
    name: "Prenez rendez-vous",
    action: () =>
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
      }),
  },
  {
    name: "Contact",
    action: () => {
      window.location.href = "mailto:contact@elpiu.ai";
    },
  },
  {
    name: "À propos",
    action: () =>
      document.getElementById("whychoose")?.scrollIntoView({
        behavior: "smooth",
      }),
  },
];

export const HeroSection = () => {
  return (
    <section
      id="top"
      className="relative min-h-[58vh] overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background"
    >
      {/* NAVBAR (inchangé) */}
      <header className="fixed top-0 z-50 w-full border-b border-primary/10 bg-background/80 backdrop-blur-md h-16">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div
            className="p-1 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={scrollToTop}
          >
            <h2 className="text-xl font-extrabold text-foreground tracking-tight flex items-center gap-1">
              <Sparkles className="inline w-5 h-5 text-primary" />
              Elpiu
            </h2>
          </div>

          <nav className="flex items-center space-x-6">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                onClick={item.action}
                className="text-foreground/70 hover:text-primary transition-colors text-base font-medium"
              >
                {item.name}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      {/* SECTION CONTENU ALIGNÉ À GAUCHE ET TAILLE LÉGÈREMENT RÉDUITE */}
      <div className="relative z-10 w-full pt-24 container mx-auto px-4 flex justify-start">
        <div className="max-w-md text-left space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm md:text-base">
            <Sparkles className="w-4 h-4" />
            <span>Votre partenaire en Intelligence Artificielle</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Automatisez ce qui freine,
            </span>
            <br />
            <span className="text-foreground">accélérez ce qui compte.</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-md">
            Agents IA, automatisations, Big Data & technologies immersives
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start pt-2">
            <Button
              size="lg"
              className="group bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-3 text-base rounded-xl shadow-lg hover:shadow-xl transition-all"
              onClick={() =>
                window.open("https://calendly.com/elpiu-ai/30min", "_blank")
              }
            >
              Prendre rendez-vous
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="px-5 py-3 text-base rounded-xl border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5"
              onClick={() =>
                document
                  .getElementById("expertises")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Découvrir nos offres
            </Button>
          </div>
        </div>
      </div>

      {/* LIGNE DE SÉPARATION TRANSPARENTE */}
      <div className="absolute bottom-0 w-full h-[1px] bg-foreground/10"></div>
    </section>
  );
};
