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
};
