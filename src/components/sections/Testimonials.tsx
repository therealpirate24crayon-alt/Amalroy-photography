import React, { useState } from "react";
import { motion } from "framer-motion";

type PersonType = "woman" | "couple" | "man";

interface Review {
  name: string;
  country: string;
  personType: PersonType;
  text: string;
}

const reviews: Review[] = [
  {
    name: "Wedding Client",
    country: "Assam",
    personType: "couple",
    text: "The photographs felt natural and elegant. The session was calm, the poses were guided clearly, and the final frames captured the real mood of the day.",
  },
  {
    name: "Portrait Client",
    country: "India",
    personType: "woman",
    text: "The portrait session was comfortable from the beginning. The direction was simple, the lighting was soft, and the images looked polished without feeling overdone.",
  },
  {
    name: "Couple Shoot Client",
    country: "India",
    personType: "couple",
    text: "The couple portraits came out warm and cinematic. The best part was how naturally the moments were captured without forcing expressions.",
  },
  {
    name: "Pre-wedding Client",
    country: "Assam",
    personType: "couple",
    text: "The shoot planning, framing, and color tone were exactly what we wanted. Every image felt clean, personal, and carefully composed.",
  },
  {
    name: "Solo Client",
    country: "India",
    personType: "woman",
    text: "The final photographs had a premium editorial feel. The posing guidance made the shoot easy even for someone not used to being photographed.",
  },
  {
    name: "Event Client",
    country: "India",
    personType: "man",
    text: "Important moments were captured without interrupting the flow of the event. The delivery felt professional and the images were easy to select.",
  },
];

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-amber-400">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function PersonIcon({ type }: { type: PersonType }) {
  const src = type === "woman" ? "/icon-woman.png" : type === "couple" ? "/icon-couple.png" : "/icon-man.png";
  return <img src={src} alt={type} className="w-10 h-10 object-contain" />;
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 180;
  const displayText = !expanded && isLong ? review.text.slice(0, 180) + "…" : review.text;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="bg-white p-6 md:p-7 flex flex-col gap-4 border border-border/50 hover:shadow-md transition-shadow duration-300"
      data-testid={`review-${index}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-foreground/35">Client Note</span>
      </div>

      <p className="text-sm text-foreground/75 leading-relaxed flex-1">
        {displayText}
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-1 text-foreground/50 hover:text-foreground underline underline-offset-2 text-xs transition-colors"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </p>

      <div className="flex items-center gap-3 pt-2 border-t border-border/40">
        <PersonIcon type={review.personType} />
        <div>
          <p className="text-sm font-semibold text-foreground">{review.name}</p>
          <p className="text-xs text-foreground/50">{review.country}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase mb-4">
            Client Stories
          </h2>
          <p className="text-base text-foreground/60">
            Selected wedding, couple, and portrait photography experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((review, i) => (
            <ReviewCard key={`${review.name}-${i}`} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
