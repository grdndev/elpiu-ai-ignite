import { ConfidentialityPolicy } from "@/components/ConfidentialityPolicy";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const ConfidentialityPolicyPage = () => {
  return (
    <div className="min-h-screen">
      {/* Back to home button */}
      <div className="container mx-auto px-4 pt-8">
        <Link to="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Button>
        </Link>
      </div>
      
      <ConfidentialityPolicy />
      <Footer />
    </div>
  );
};

export default ConfidentialityPolicyPage;
