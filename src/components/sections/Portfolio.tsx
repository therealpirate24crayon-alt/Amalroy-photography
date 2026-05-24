import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = ["Couples", "Solo", "Wedding"] as const;
type Tab = (typeof tabs)[number];

type PortfolioImage = {
  src: string;
  alt: string;
  position?: string;
};

const portfolioImages: Record<Tab, PortfolioImage[]> = {
  Couples: [
    {
      src: "/images/amal-01.jpg",
      alt: "Wedding couple framed under bright architecture",
      position: "center 40%",
    },
    {
      src: "/images/amal-05.jpg",
      alt: "Couple holding hands in traditional attire",
      position: "center center",
    },
    {
      src: "/images/amal-14.jpg",
      alt: "Close couple portrait in soft light",
      position: "center center",
    },
    {
      src: "/images/amal-10.jpg",
      alt: "Couple walking near a large tree",
      position: "center center",
    },
    {
      src: "/images/amal-12.jpg",
      alt: "Couple dancing outdoors under trees",
      position: "center center",
    },
    {
      src: "/images/amal-04.jpg",
      alt: "Traditional couple portrait near an old structure",
      position: "center center",
    },
  ],
  Solo: [
    {
      src: "/images/amal-06.jpg",
      alt: "Elegant solo portrait in traditional saree",
      position: "center center",
    },
    {
      src: "/images/amal-09.jpg",
      alt: "Solo portrait in rich indoor decor",
      position: "center center",
    },
    {
      src: "/images/amal-11.jpg",
      alt: "Indoor solo portrait in traditional attire",
      position: "center center",
    },
    {
      src: "/images/amal-13.jpg",
      alt: "Close solo portrait with soft expression",
      position: "center 35%",
    },
    {
      src: "/images/amal-16.jpg",
      alt: "Outdoor solo portrait on red stairway",
      position: "center center",
    },
    {
      src: "/images/amal-17.jpg",
      alt: "Solo portrait with horse on open landscape",
      position: "center center",
    },
  ],
  Wedding: [
    {
      src: "/images/amal-02.jpg",
      alt: "Wedding couple wearing floral garlands",
      position: "center center",
    },
    {
      src: "/images/amal-03.jpg",
      alt: "Soft wedding portrait of a couple",
      position: "center center",
    },
    {
      src: "/images/amal-07.jpg",
      alt: "Wedding couple in theatre seating",
      position: "center center",
    },
    {
      src: "/images/amal-08.jpg",
      alt: "Wedding couple portrait inside auditorium",
      position: "center center",
    },
    {
      src: "/images/amal-15.jpg",
      alt: "Bridal portrait with calm minimal background",
      position: "center center",
    },
    {
      src: "/images/amal-10.jpg",
      alt: "Traditional wedding couple walking outdoors",
      position: "center center",
    },
  ],
};

function GalleryCard({ image, className = "", delay = 0 }: { image: PortfolioImage; className?: string; delay?: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      className={`group overflow-hidden bg-white p-[10px] shadow-[0_3px_14px_rgba(0,0,0,0.12)] ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        style={{ objectPosition: image.position ?? "center" }}
      />
    </motion.figure>
  );
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<Tab>("Couples");
  const [featured, second, third, ...bottomImages] = portfolioImages[activeTab];

  return (
    <section id="portfolio" className="bg-[#e3e3e3] py-16 md:py-20 xl:py-24">
      <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-7 flex flex-col gap-5 md:mb-9 md:flex-row md:items-center md:justify-between">
          <h2 className="font-sans text-[1.75rem] font-extrabold uppercase leading-none tracking-[0.32em] text-[#202426] sm:text-[2rem] md:text-[2.25rem]">
            Our Work
          </h2>

          <div className="flex w-full gap-3 overflow-x-auto pb-1 md:w-auto md:justify-end md:overflow-visible md:pb-0">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`min-w-[128px] rounded-[6px] border px-7 py-3 text-center text-xs font-extrabold uppercase tracking-[0.28em] shadow-sm transition-all duration-200 md:min-w-[138px] ${
                    isActive
                      ? "border-[#242424] bg-[#303030] text-white"
                      : "border-[#646464] bg-[#696969] text-white hover:bg-[#565656]"
                  }`}
                  aria-pressed={isActive}
                  data-testid={`tab-${tab.toLowerCase()}`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2.1fr_1fr_1fr]">
              <GalleryCard image={featured} className="h-[310px] sm:h-[390px] lg:h-[515px]" />
              <GalleryCard image={second} className="h-[310px] sm:h-[390px] lg:h-[515px]" delay={0.06} />
              <GalleryCard image={third} className="h-[310px] sm:h-[390px] lg:h-[515px]" delay={0.12} />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {bottomImages.map((image, index) => (
                <GalleryCard
                  key={`${activeTab}-${image.src}`}
                  image={image}
                  delay={0.06 * (index + 3)}
                  className="h-[300px] sm:h-[360px] lg:h-[410px]"
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
