"use client"

import { motion } from "framer-motion"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"
import { useCallback } from "react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    client: "TechStart Inc.",
    task: "Redesign corporate website",
    result: "Increased conversion by 40%",
    text: "The attention to detail and smooth animations completely transformed our brand image.",
  },
  {
    client: "Creative Studio",
    task: "Interactive Portfolio",
    result: "Award-winning design",
    text: "Incredible work on the 3D elements. The site feels alive and responsive.",
  },
  {
    client: "E-Shop Pro",
    task: "Headless Shopify Store",
    result: "2x Faster Load Time",
    text: "Professional, fast, and technically proficient. Highly recommended.",
  },
  {
    client: "Digital Agency",
    task: "Marketing Website",
    result: "50% More Leads",
    text: "Outstanding execution. The new site perfectly captures our brand identity.",
  },
  {
    client: "StartupHub",
    task: "SaaS Platform UI",
    result: "User Satisfaction +35%",
    text: "Clean, modern design that our users love. Great attention to UX details.",
  },
  {
    client: "FitnessPro",
    task: "Mobile App Design",
    result: "4.8★ App Store Rating",
    text: "Beautiful animations and intuitive interface. Exceeded all expectations.",
  },
  {
    client: "EduTech Solutions",
    task: "Learning Platform",
    result: "Engagement Up 60%",
    text: "The interactive elements made learning fun. Students love the new platform.",
  },
  {
    client: "Fashion Boutique",
    task: "E-commerce Redesign",
    result: "Sales Doubled",
    text: "Stunning visuals and smooth checkout process. Our conversion rate skyrocketed.",
  },
  {
    client: "FinanceApp",
    task: "Dashboard Redesign",
    result: "Reduced Support Tickets 45%",
    text: "Intuitive design made complex data easy to understand. Users find everything instantly.",
  },
]

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: "start",
    slidesToScroll: 1,
  })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section className="py-20 bg-background/50">
      <div className="container px-4 mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Client Stories</h2>

        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card border border-border p-8 rounded-2xl relative flex-[0_0_100%] md:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] min-w-0"
                >
                  <Quote className="absolute top-8 right-8 w-8 h-8 text-primary/20" />
                  <div className="mb-6">
                    <div className="text-sm text-primary font-medium mb-1">Task</div>
                    <div className="font-semibold">{item.task}</div>
                  </div>
                  <p className="text-muted-foreground mb-6 italic">&quot;{item.text}&quot;</p>
                  <div className="border-t border-border pt-4">
                    <div className="font-bold">{item.client}</div>
                    <div className="text-sm text-secondary">{item.result}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="rounded-full"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
