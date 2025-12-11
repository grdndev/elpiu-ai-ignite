import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    project: "Agent IA d'Onboarding",
    rating: 5,
    text: "Le travail a été exécuté avec succès et dans un professionnalisme collaboratif exceptionnel merci",
    author: "le1020",
    date: "27 octobre 2024",
  },
  {
    project: "Création d'un chatbot Wordpress avec l'API Mistral",
    rating: 5,
    text: "Tarif très avantageux pour un chatbot sous WP. Quelques retouches graphiques offertes. La communication est facile et Jayan est réactif sur Whatsapp.",
    author: "fredericm248y",
    date: "29 septembre 2024",
  },
  {
    project: "Agent Mail",
    rating: 5,
    text: "Jayan s'est montré disponible et a su dépasser mes attentes. Il est de très bon conseil je vous le recommande si vous avez un projet.",
    author: "s4d400ae0",
    date: "18 juin 2024",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 px-4 bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Témoignages clients
          </h2>
          <p className="text-xl text-secondary-foreground/80">
            La satisfaction de nos clients est notre priorité
          </p>
          <div className="flex justify-center items-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-primary text-primary" />
            ))}
            <span className="ml-2 text-lg font-semibold">5/5</span>
          </div>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <Card className="border-secondary-foreground/10 bg-secondary-foreground/5">
                  <CardContent className="p-8 space-y-6">
                    <div>
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                        ))}
                      </div>
                      <h3 className="text-xl font-semibold mb-3">
                        {testimonial.project}
                      </h3>
                      <p className="text-lg text-secondary-foreground/90 leading-relaxed">
                        "{testimonial.text}"
                      </p>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-secondary-foreground/10">
                      <span className="font-medium">{testimonial.author}</span>
                      <span className="text-sm text-secondary-foreground/70">
                        {testimonial.date}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-secondary-foreground border-secondary-foreground/20 hover:bg-secondary-foreground/10" />
          <CarouselNext className="text-secondary-foreground border-secondary-foreground/20 hover:bg-secondary-foreground/10" />
        </Carousel>

        <div className="text-center mt-8">
          <a 
            href="https://www.codeur.com/-grdnd/evaluations" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            Voir toutes nos évaluations →
          </a>
        </div>
      </div>
    </section>
  );
};
