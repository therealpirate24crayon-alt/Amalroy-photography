import React from "react";
import { motion } from "framer-motion";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Phone } from "lucide-react";

const photographers = [
  {
    name: "Amal Roy",
    handle: "@amalroy_photography",
    bio: "Amal Roy is the photographer behind amalroy_photography, focused on wedding, pre-wedding, couple, and solo portrait photography. The visual approach is soft, composed, and emotion-first, with natural posing guidance throughout the session.",
    socials: [
      { icon: SiInstagram, href: "https://www.instagram.com/amalroy_photography/", label: "Instagram" },
      { icon: SiWhatsapp, href: "https://wa.me/918876076647", label: "WhatsApp" },
      { icon: Phone, href: "tel:+918876076647", label: "Phone" },
    ],
    image: "/images/amal-brand-mark.jpg",
  },
];

export default function Photographers() {
  return (
    <section id="photographers" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase">
            Behind the Lens
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:gap-16 max-w-xl mx-auto">
          {photographers.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="flex flex-col items-center text-center"
              data-testid={`photographer-${person.handle}`}
            >
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-6 shadow-md bg-background">
                <img
                  src={person.image}
                  alt={`${person.name} brand mark`}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>

              <h3 className="text-xl md:text-2xl font-serif font-bold uppercase tracking-wide mb-2">
                {person.name}
              </h3>
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-foreground/45 mb-4">
                {person.handle}
              </p>

              <div className="flex items-center gap-4 mb-5">
                {person.socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="text-foreground/50 hover:text-foreground transition-colors duration-200"
                    data-testid={`link-${person.handle}-${label.toLowerCase()}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              <p className="text-base text-foreground/70 leading-relaxed">
                {person.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
