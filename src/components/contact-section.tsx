import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { profile } from "@/content/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contato" className="section-block page-container contact-section reveal">
      <p className="section-label">
        <span>04 /</span> CONTATO
      </p>

      <h2 className="contact-title font-display">
        Vamos construir
        <br />
        algo <span className="text-primary">juntos?</span>
      </h2>

      <p className="contact-lead text-muted-foreground">
        Tem uma ideia ou um projeto em mente? Me chama.
      </p>

      <div className="contact-actions">
        <ShimmerButton
          type="button"
          className="contact-shimmer"
          background="#D99B56"
          shimmerColor="#fff7eb"
          shimmerDuration="2.4s"
          borderRadius="4px"
          aria-label={`Enviar e-mail para ${profile.email}`}
          onClick={() => {
            window.location.href = `mailto:${profile.email}`;
          }}
        >
          <span className="relative z-10 inline-flex items-center gap-2.5">
            <Mail size={18} aria-hidden="true" />
            Falar por e-mail
          </span>
        </ShimmerButton>

        <Button
          type="button"
          variant="portfolioOutline"
          className="contact-copy"
          onClick={copyEmail}
          aria-live="polite"
          aria-label={copied ? "E-mail copiado" : `Copiar e-mail ${profile.email}`}
        >
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? "E-mail copiado" : "Copiar e-mail"}
        </Button>
      </div>

      <p className="contact-location">
        <MapPin size={14} aria-hidden="true" />
        {profile.location}
      </p>

      <div className="contact-socials">
        <Button variant="ghost" asChild>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de João Felipe"
          >
            <Github aria-hidden="true" /> GitHub
          </a>
        </Button>
        <Button variant="ghost" asChild>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de João Felipe"
          >
            <Linkedin aria-hidden="true" /> LinkedIn
          </a>
        </Button>
        <Button variant="ghost" asChild>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp de João Felipe"
          >
            <WhatsAppIcon /> WhatsApp
          </a>
        </Button>
      </div>
    </section>
  );
}
