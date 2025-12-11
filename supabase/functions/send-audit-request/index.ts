import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface AuditRequest {
  name: string;
  email: string;
  sector: string;
  need: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, sector, need }: AuditRequest = await req.json();
    
    console.log("Audit request received from:", email);

    // Envoyer l'email à contact@elpiu.ai
    const emailResponse = await resend.emails.send({
      from: "ELPIU <onboarding@resend.dev>",
      to: ["contact@elpiu.ai"],
      subject: `Nouvelle demande d'audit - ${name}`,
      html: `
        <h1>Nouvelle demande d'audit gratuit</h1>
        <h2>Informations du client :</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Secteur d'activité :</strong> ${sector}</p>
        <h2>Besoin exprimé :</h2>
        <p>${need}</p>
        <hr>
        <p style="color: #666; font-size: 12px;">Cette demande a été soumise via le formulaire de contact du site ELPIU.</p>
      `,
    });

    console.log("Email sent successfully to contact@elpiu.ai:", emailResponse);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-audit-request function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
