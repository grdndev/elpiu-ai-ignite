import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Database, Lock, Eye, UserCheck, Cookie, FileEdit, Mail } from "lucide-react";

export const ConfidentialityPolicy = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-primary/5 via-background to-background min-h-screen">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Politique de <span className="text-primary">confidentialité</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Protection de vos données personnelles
          </p>
        </div>

        <Card className="border-primary/20 shadow-xl">
          <CardContent className="p-8 md:p-12 space-y-8">
            {/* Préambule */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Préambule</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  La société ELPIU, SASU au capital de 1 000€, immatriculée sous le numéro SIREN 990 254 799 
                  et dont le siège social est situé au 14 rue Père Poignant, 97438 Sainte-Marie (La Réunion), 
                  attache une grande importance à la protection de vos données personnelles.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Collecte des données */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Collecte des données</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl space-y-4">
                <div>
                  <p className="font-semibold mb-3">Nous collectons les données suivantes :</p>
                  <ul className="space-y-2 text-muted-foreground ml-6">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Données d'identification (nom, prénom, entreprise, email)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Données de navigation via cookies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Données de contact via formulaires</span>
                    </li>
                  </ul>
                </div>
                
                <div className="pt-4">
                  <p className="font-semibold mb-3">Ces données sont collectées à des fins de :</p>
                  <ul className="space-y-2 text-muted-foreground ml-6">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Réponse aux demandes via formulaires</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Prise de rendez-vous et devis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Analyse statistique (Google Analytics ou équivalent)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Amélioration des services</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Consentement */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <UserCheck className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Consentement</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  En utilisant notre site et nos services, vous consentez à cette collecte de données 
                  dans le cadre strict des finalités définies.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Conservation des données */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Conservation des données</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  Les données sont conservées pour une durée maximale de <span className="font-semibold text-foreground">3 ans</span> à 
                  compter du dernier contact ou de la fin de la relation contractuelle.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Partage des données */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Partage des données</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  Vos données ne sont partagées avec aucun tiers sans votre accord explicite, sauf obligation légale.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Sécurité */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Sécurité</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées 
                  pour garantir un niveau de sécurité adapté.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Vos droits */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Vos droits</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Conformément au <span className="font-semibold text-foreground">RGPD</span> (Règlement général sur la protection des données), 
                  vous pouvez :
                </p>
                <ul className="space-y-2 text-muted-foreground ml-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Accéder à vos données</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Demander leur rectification ou leur suppression</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Vous opposer à leur traitement</span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-border/30">
                  <p className="text-muted-foreground">
                    Pour exercer vos droits : 
                    <a href="mailto:contact@elpiu.re" className="ml-2 text-primary hover:underline font-semibold">
                      contact@elpiu.re
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Cookies */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Cookie className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Cookies</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  Des cookies peuvent être installés pour des besoins de navigation, d'analyse et d'amélioration du site. 
                  Vous pouvez à tout moment modifier vos préférences via le bandeau cookies.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Modification de la politique */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <FileEdit className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Modification de la politique</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <p className="text-muted-foreground leading-relaxed">
                  ELPIU se réserve le droit de modifier la présente politique à tout moment. 
                  La date de dernière mise à jour fera foi.
                </p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Responsable du traitement */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Responsable du traitement des données</h2>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-xl">
                <div className="space-y-2">
                  <p className="font-semibold text-lg">Jayan Grondin</p>
                  <p className="text-muted-foreground">
                    <a href="mailto:contact@elpiu.ai" className="text-primary hover:underline">
                      contact@elpiu.ai
                    </a>
                  </p>
                </div>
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
