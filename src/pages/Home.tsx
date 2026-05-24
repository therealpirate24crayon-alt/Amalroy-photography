import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Portfolio from "@/components/sections/Portfolio";
import Photographers from "@/components/sections/Photographers";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <Story />
        <Portfolio />
        <Photographers />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
