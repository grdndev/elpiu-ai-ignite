import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    sector: "",
    need: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-audit-request", {
        body: formData,
      });

      if (error) {
        console.error("Error sending audit request:", error);
        toast.error("Une erreur est survenue. Veuillez réessayer.");
      } else {
        toast.success(
          "Demande envoyée avec succès! Nous vous contacterons bientôt."
        );
        setFormData({ name: "", email: "", sector: "", need: "" });
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 bg-gradient-to-br from-primary/5 via-background to-background"
    >
      <div className="container mx-auto max-w-4xl">
        <Card className="border-primary/20 shadow-xl">
          <CardHeader className="text-center space-y-4 pb-8">
            <CardTitle className="text-4xl md:text-5xl font-bold">
              Vous voulez <span className="text-primary">automatiser</span>{" "}
              votre business ?
            </CardTitle>
            <p className="text-xl text-muted-foreground">
              Parlons-en. Remplissez ce formulaire ou prenez directement
              rendez-vous.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Nom complet
                  </label>
                  <Input
                    id="name"
                    placeholder="Jean Dupont"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="border-primary/20 focus:border-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email professionnel
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jean@entreprise.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="border-primary/20 focus:border-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="sector" className="text-sm font-medium">
                  Secteur d'activité
                </label>
                <Input
                  id="sector"
                  placeholder="E-commerce, Santé, Finance..."
                  value={formData.sector}
                  onChange={(e) =>
                    setFormData({ ...formData, sector: e.target.value })
                  }
                  required
                  className="border-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="need" className="text-sm font-medium">
                  Décrivez votre besoin
                </label>
                <Textarea
                  id="need"
                  placeholder="Je souhaite automatiser..."
                  value={formData.need}
                  onChange={(e) =>
                    setFormData({ ...formData, need: e.target.value })
                  }
                  required
                  rows={4}
                  className="border-primary/20 focus:border-primary"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Envoi en cours..."
                    : "Demander un audit gratuit"}
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="flex-1 border-2 border-primary/20 hover:border-primary/40"
                  onClick={() =>
                    window.open("https://calendly.com/elpiu-ai/30min", "_blank")
                  }
                >
                  Prendre rendez-vous
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
