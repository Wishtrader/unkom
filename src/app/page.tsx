"use client"

import dynamic from "next/dynamic"

const HeroSection = dynamic(() => import("@/components/sections/hero").then(mod => mod.HeroSection), { ssr: false })
const AboutSection = dynamic(() => import("@/components/sections/about").then(mod => mod.AboutSection), { ssr: false })
const PricingSection = dynamic(() => import("@/components/sections/pricing").then(mod => mod.PricingSection), { ssr: false })
const PortfolioSection = dynamic(() => import("@/components/sections/portfolio").then(mod => mod.PortfolioSection), { ssr: false })
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials").then(mod => mod.TestimonialsSection), { ssr: false })
const ContactSection = dynamic(() => import("@/components/sections/contact").then(mod => mod.ContactSection), { ssr: false })

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-0">
      <HeroSection />
      <AboutSection />
      <PricingSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
