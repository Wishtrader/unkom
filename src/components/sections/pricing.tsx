"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Basic",
    price: "$150–300",
    description: "Perfect for simple landing pages or small fixes.",
    features: ["Responsive Design", "Basic SEO", "Fast Delivery", "1 Revision"],
  },
  {
    name: "Standard",
    price: "$500–900",
    description: "Ideal for corporate websites and blogs.",
    features: ["Everything in Basic", "CMS Integration", "Animations", "3 Revisions"],
    popular: true,
  },
  {
    name: "Advanced",
    price: "$1200–2000",
    description: "For complex web applications and e-commerce.",
    features: ["Everything in Standard", "Custom Functionality", "Performance Optimization", "Unlimited Revisions"],
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-background/50">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Pricing</h2>
          <p className="text-muted-foreground">Transparent pricing for your needs.</p>
          <p className="text-sm text-primary mt-2">Hourly Rate: $20–35/hour</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-2xl border flex flex-col ${
                plan.popular
                  ? "border-primary bg-primary/5 shadow-[0_0_30px_rgba(124,58,237,0.1)]"
                  : "border-border bg-card"
              } hover:scale-105 transition-transform duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold mb-4 text-primary">{plan.price}</div>
              <p className="text-muted-foreground mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-secondary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-auto" variant={plan.popular ? "neon" : "outline"}>
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
