import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] pt-24 pb-16 flex items-center overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p className="text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase mb-4">
            Wedding • Portrait • Storytelling
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-[1.1] mb-6 uppercase">
            Memories<br />
            <span className="text-foreground">with soul</span>
          </h1>
          <p className="text-base md:text-lg text-foreground/80 leading-relaxed mb-8 font-sans">
            <strong className="font-semibold text-foreground">amalroy_photography</strong> creates refined wedding, couple, and portrait photographs with natural direction, soft tones, and story-led frames made to feel personal.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="rounded-none font-medium tracking-wide uppercase px-8 h-14 bg-foreground text-background hover:bg-foreground/90">
              <a href="#portfolio">See Portfolio</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-none font-medium tracking-wide uppercase px-8 h-14 border-foreground/30 text-foreground hover:bg-foreground hover:text-background transition-colors">
              <a href="tel:+918876076647">Call +91 8876076647</a>
            </Button>
          </div>
        </motion.div>

        <div className="relative h-[500px] md:h-[600px] w-full flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
            animate={{ opacity: 1, rotate: -2, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="absolute z-30 shadow-2xl bg-white p-3 pb-12 rounded-sm transform -rotate-2"
          >
            <div className="w-[280px] md:w-[360px] h-[340px] md:h-[440px] overflow-hidden">
              <img 
                src="/images/amal-01.jpg" 
                alt="Wedding couple portrait by amalroy_photography" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 6 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="absolute z-20 shadow-xl bg-white p-3 pb-12 rounded-sm transform rotate-6 translate-x-12 translate-y-6 opacity-80"
          >
             <div className="w-[280px] md:w-[360px] h-[340px] md:h-[440px] bg-muted overflow-hidden grayscale contrast-125">
              <img 
                src="/images/amal-05.jpg" 
                alt="Traditional couple portrait by amalroy_photography" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: -8 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="absolute z-10 shadow-lg bg-white p-3 pb-12 rounded-sm transform -rotate-8 -translate-x-12 translate-y-12 opacity-60"
          >
             <div className="w-[280px] md:w-[360px] h-[340px] md:h-[440px] bg-muted overflow-hidden sepia opacity-50">
               <img 
                src="/images/amal-14.jpg" 
                alt="Close couple portrait by amalroy_photography" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-48 opacity-5 pointer-events-none z-0">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full fill-current">
          <path d="M0,100 L0,80 L20,80 L20,60 L40,60 L40,90 L60,90 L60,50 L80,50 L80,70 L100,70 L100,40 L120,40 L120,80 L140,80 L140,30 L160,30 L160,70 L180,70 L180,20 L200,20 L200,60 L220,60 L220,10 L240,10 L240,50 L260,50 L260,30 L280,30 L280,80 L300,80 L300,40 L320,40 L320,90 L340,90 L340,50 L360,50 L360,70 L380,70 L380,20 L400,20 L400,60 L420,60 L420,10 L440,10 L440,80 L460,80 L460,40 L480,40 L480,100 Z" />
          <path d="M480,100 L480,40 L500,40 L500,80 L520,80 L520,30 L530,30 L530,10 L535,0 L540,10 L540,30 L550,30 L550,70 L570,70 L570,20 L590,20 L590,60 L610,60 L610,40 L630,40 L630,90 L650,90 L650,50 L670,50 L670,80 L690,80 L690,30 L710,30 L710,70 L730,70 L730,20 L750,20 L750,60 L770,60 L770,10 L790,10 L790,80 L810,80 L810,40 L830,40 L830,90 L850,90 L850,50 L870,50 L870,70 L890,70 L890,20 L910,20 L910,60 L930,60 L930,10 L950,10 L950,50 L970,50 L970,30 L990,30 L990,80 L1000,80 L1000,100 Z" />
        </svg>
      </div>
    </section>
  );
}
