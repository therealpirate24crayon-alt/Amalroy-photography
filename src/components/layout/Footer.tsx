import React from "react";
import { Button } from "@/components/ui/button";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Phone } from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/amalroy_photography/";
const WHATSAPP_URL = "https://wa.me/918876076647";

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <img src="/logo.svg" alt="amalroy_photography" className="h-8 mb-6" />
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              amalroy_photography creates elegant wedding, pre-wedding, couple, and portrait photographs with a clean editorial feel and warm storytelling.
            </p>
            <div className="flex items-center gap-4">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-foreground" aria-label="Instagram">
                <SiInstagram className="h-5 w-5" />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-foreground" aria-label="WhatsApp">
                <SiWhatsapp className="h-5 w-5" />
              </a>
              <a href="tel:+918876076647" className="text-foreground/60 hover:text-foreground" aria-label="Phone">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif uppercase font-bold text-sm mb-6 tracking-widest">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Home", href: "#" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Packages", href: "#packages" },
                { label: "About", href: "#photographers" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif uppercase font-bold text-sm mb-6 tracking-widest">Services</h4>
            <ul className="flex flex-col gap-3">
              {["Wedding", "Pre-wedding", "Couples", "Solo Portraits"].map((link) => (
                <li key={link}>
                  <a href="#portfolio" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif uppercase font-bold text-sm mb-6 tracking-widest">Contact</h4>
            <p className="text-sm text-muted-foreground mb-4">
              For bookings, availability, and package discussion, contact directly by phone, WhatsApp, or Instagram.
            </p>
            <div className="flex flex-col gap-3">
              <a href="tel:+918876076647" className="text-sm font-medium text-foreground hover:text-foreground/70 transition-colors">
                +91 8876076647
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground hover:text-foreground/70 transition-colors">
                @amalroy_photography
              </a>
              <Button asChild className="rounded-none px-6 w-fit">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 amalroy_photography. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
