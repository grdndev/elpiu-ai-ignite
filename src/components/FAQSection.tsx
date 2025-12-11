import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quels types d'entreprises accompagnez-vous ?",
    answer: "Nous accompagnons tous types d'entreprises : TPE, PME, ETI et Grands Comptes, dans tous les secteurs d'activité. Que vous soyez en France métropolitaine ou dans les DOM, nous adaptons nos solutions IA à vos besoins spécifiques.",
  },
  {
    question: "Combien de temps prend la mise en place d'une solution IA ?",
    answer: "Le délai dépend de la complexité du projet. Un chatbot simple peut être déployé en 2-3 semaines, tandis qu'une solution d'automatisation complète peut prendre 1-3 mois. Nous établissons un planning précis après l'audit initial gratuit.",
  },
  {
    question: "Ai-je besoin de compétences techniques pour utiliser vos solutions ?",
    answer: "Non ! Nos solutions sont conçues pour être intuitives et faciles à utiliser. Nous proposons également une formation complète et un accompagnement personnalisé pour vous rendre autonome rapidement.",
  },
  {
    question: "Proposez-vous un accompagnement après la mise en place ?",
    answer: "Absolument. Nous offrons un suivi humain et personnalisé après le déploiement, avec maintenance, optimisations et support technique. Votre réussite est notre priorité.",
  },
];

export const FAQSection = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Questions <span className="text-primary">fréquentes</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Toutes les réponses à vos interrogations sur l'IA
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card border border-border/50 rounded-xl px-6 hover:border-primary/30 transition-colors"
            >
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
