import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Story() {
  return (
    <section id="packages" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <img 
            src="/images/amal-polaroids.jpg" 
            alt="amalroy_photography wedding and portrait collage" 
            className="w-full h-auto max-w-lg mx-auto transform -rotate-2 hover:rotate-0 transition-transform duration-500 ease-out"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-6 uppercase">
            Let us capture your <br/> wedding story
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed mb-8">
            From traditional wedding rituals and couple portraits to solo editorial frames, every session is planned around emotion, comfort, and clean visual storytelling. The focus is simple: photographs that feel elegant today and meaningful years later.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            {["Weddings", "Pre-wedding", "Portraits"].map((item) => (
              <div key={item} className="border border-border bg-background px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.22em] text-foreground/70">
                {item}
              </div>
            ))}
          </div>
          <Button asChild size="lg" variant="outline" className="rounded-none font-medium tracking-wide uppercase px-8 h-14 border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors">
            <a href="https://wa.me/918876076647" target="_blank" rel="noopener noreferrer">
              Discuss a Shoot
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
