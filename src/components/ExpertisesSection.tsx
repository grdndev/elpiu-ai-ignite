/*import { Bot, Workflow, Brain, Database, Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const expertises = [
  {
    icon: Bot,
    title: "Agents IA intelligents",
    description:
      "Chatbots, assistants vocaux, agents réceptionnistes autonomes pour optimiser vos interactions clients 24/7.",
  },
  {
    icon: Workflow,
    title: "Automatisations métiers",
    description:
      "Intégrations avec n8n, Make, Zapier et APIs pour automatiser vos processus et gagner un temps précieux.",
  },
  {
    icon: Brain,
    title: "Data Science & ML",
    description:
      "Analyse prédictive, segmentation clients et modèles de machine learning pour des décisions data-driven.",
  },
  {
    icon: Database,
    title: "Big Data",
    description:
      "Architecture, traitement massif de données et visualisation pour exploiter tout le potentiel de vos données.",
  },
  {
    icon: Eye,
    title: "Technologies immersives",
    description:
      "Hologrammes, avatars 3D et interfaces avec IA visuelle pour des expériences utilisateur innovantes.",
  },
];

export const ExpertisesSection = () => {
  return (
    <section id="expertises" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nos <span className="text-primary">expertises</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Des solutions IA sur-mesure pour transformer votre entreprise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {expertises.map((expertise, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50 hover:border-primary/30 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <expertise.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{expertise.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {expertise.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};*/

/*import { Bot, Workflow, Brain, Database, Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const expertises = [
  {
    icon: Bot,
    title: "Agents IA intelligents",
    description:
      "Chatbots, assistants vocaux, agents réceptionnistes autonomes pour optimiser vos interactions clients 24/7.",
  },
  {
    icon: Workflow,
    title: "Automatisations métiers",
    description:
      "Intégrations avec n8n, Make, Zapier et APIs pour automatiser vos processus et gagner un temps précieux.",
  },
  {
    icon: Brain,
    title: "Data Science & ML",
    description:
      "Analyse prédictive, segmentation clients et modèles de machine learning pour des décisions data-driven.",
  },
  {
    icon: Database,
    title: "Big Data",
    description:
      "Architecture, traitement massif de données et visualisation pour exploiter tout le potentiel de vos données.",
  },
  {
    icon: Eye,
    title: "Technologies immersives",
    description:
      "Hologrammes, avatars 3D et interfaces avec IA visuelle pour des expériences utilisateur innovantes.",
  },
];

export const ExpertisesSection = () => {
  return (
    <section id="expertises" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nos <span className="text-primary">expertises</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Des solutions IA sur-mesure pour transformer votre entreprise
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2 max-w-full mx-auto">
          {expertises.map((expertise, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border-border/50 hover:border-primary/30 animate-fade-in w-full"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-20 h-20 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <expertise.icon className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl md:text-3xl">
                  {expertise.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-lg md:text-base">
                  {expertise.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};*/

import { Bot, Workflow, Brain, Database, Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const expertises = [
  {
    icon: Bot,
    title: "Agents IA intelligents",
    description:
      "Chatbots, assistants vocaux, agents réceptionnistes autonomes pour optimiser vos interactions clients 24/7.",
  },
  {
    icon: Workflow,
    title: "Automatisations métiers",
    description:
      "Intégrations avec n8n, Make, Zapier et APIs pour automatiser vos processus et gagner un temps précieux.",
  },
  {
    icon: Brain,
    title: "Data Science & ML",
    description:
      "Analyse prédictive, segmentation clients et modèles de machine learning pour des décisions data-driven.",
  },
  {
    icon: Database,
    title: "Big Data",
    description:
      "Architecture, traitement massif de données et visualisation pour exploiter tout le potentiel de vos données.",
  },
  {
    icon: Eye,
    title: "Technologies immersives",
    description:
      "Hologrammes, avatars 3D et interfaces avec IA visuelle pour des expériences utilisateur innovantes.",
  },
];

export const ExpertisesSection = () => {
  return (
    <div className="relative">
      <section id="expertises" className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nos <span className="text-primary">expertises</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Des solutions IA sur-mesure pour transformer votre entreprise
            </p>
          </div>

          {/* Grille : 1 colonne par défaut, 2 colonnes dès l'écran sm (cartes larges) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-full mx-auto">
            {expertises.map((expertise, index) => (
              <Card
                key={index}
                // CHANGEMENT MAJEUR : Augmentation de la hauteur minimale de 350px à 450px
                className="group h-full flex flex-col min-h-[450px] hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-border/50 hover:border-primary/30 animate-fade-in w-full"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Rembourrage généreux pour l'effet "bloc" */}
                <CardHeader className="p-6 md:p-8">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <expertise.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl md:text-3xl font-bold">
                    {expertise.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow p-6 pt-0 md:p-8 md:pt-0">
                  <CardDescription className="text-base md:text-lg">
                    {expertise.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* LIGNE DE SÉPARATION TRANSPARENTE ajoutée ici */}
      <div className="absolute bottom-0 w-full h-[1px] bg-foreground/10"></div>
    </div>
  );
};
