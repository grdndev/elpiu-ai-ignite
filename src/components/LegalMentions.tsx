import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Building2, Globe, Shield, Scale, FileText } from "lucide-react";

export const LegalMentions = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-primary/5 via-background to-background min-h-screen">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Mentions <span className="text-primary">légales</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Informations légales et réglementaires
          </p>
        </div>

        <Card className="border-primary/20 shadow-xl">
          <CardContent className="p-8 md:p-12 space-y-8">
            {/* Introduction */}
            <div className="text-muted-foreground leading-relaxed">
              <p>
                Conformément aux dispositions des Articles 6-III et 19 de la Loi n°2004-575 du 21 juin 2004 
                pour la Confiance dans l'économie numérique, dite L.C.E.N., nous portons à la connaissance 
                des utilisateurs et visiteurs du site ELPIU les informations suivantes :
              </p>
            </div>

            <Separator className="my-8" />

            {/* Éditeur du site */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Éditeur du site</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 bg-muted/30 p-6 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Raison sociale</p>
                  <p className="font-semibold text-lg">ELPIU</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Forme juridique</p>
                  <p className="font-semibold">Société par Actions Simplifiée Unipersonnelle (SASU)</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Capital social</p>
                  <p className="font-semibold">1 000 €</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">SIREN</p>
                  <p className="font-semibold">990 254 799</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">SIRET</p>
                  <p className="font-semibold">990 254 799 00010</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">TVA intracommunautaire</p>
                  <p className="font-semibold">FR20990254799</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Code APE</p>
                  <p className="font-semibold">62.02A – Conseil en systèmes et logiciels informatiques</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">RCS</p>
                  <p className="font-semibold">Saint-Denis de La Réunion</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Adresse du siège social</p>
                  <p className="font-semibold">14 rue Père Poignant, 97438 Sainte-Marie, La Réunion</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Représentant légal</p>
                  <p className="font-semibold">Jayan Grondin</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Email</p>
                  <p className="font-semibold">
                    <a href="mailto:contact@elpiu.re" className="text-primary hover:underline">
                      contact@elpiu.re
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Hébergement */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Hébergement</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl space-y-3">
                <p className="text-muted-foreground">Le site est hébergé par :</p>
                <div className="space-y-2">
                  <p className="font-semibold text-lg">Hostinger International Ltd</p>
                  <p className="text-muted-foreground">61 Lordou Vironos Street, 6023 Larnaca, Chypre</p>
                  <p>
                    <a 
                      href="https://www.hostinger.fr" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      www.hostinger.fr
                      <Globe className="w-4 h-4" />
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Responsabilité */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Responsabilité</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  L'éditeur du site met à disposition un contenu informatif et veille à sa qualité. 
                  Toutefois, il ne saurait être tenu responsable de toute omission, inexactitude ou lacune.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Propriété intellectuelle */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Scale className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Propriété intellectuelle</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  Toute reproduction ou représentation totale ou partielle du site, des textes, images, 
                  ou tout autre contenu est interdite sans l'autorisation expresse d'ELPIU.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Modification des mentions */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Modification des mentions</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  ELPIU se réserve le droit de modifier à tout moment les présentes mentions légales.
                </p>
              </div>
            </div>

            {/* Footer info */}
            <div className="mt-12 pt-8 border-t border-border/50">
              <p className="text-sm text-muted-foreground text-center">
                Dernière mise à jour : Novembre 2025
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
