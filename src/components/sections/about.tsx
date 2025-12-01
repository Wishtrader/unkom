"use client"

import { motion } from "framer-motion"
import { Code, Layout, Zap, Palette } from "lucide-react"

const skills = [
  { name: "Webflow", icon: Layout },
  { name: "Framer", icon: Palette },
  { name: "React", icon: Code },
  { name: "Next.js", icon: Zap },
  { name: "Tailwind CSS", icon: Palette },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">About Me</h2>
          <p className="text-lg text-muted-foreground">
            I am a passionate Frontend Developer with a keen eye for design. I bridge the gap between
            design and engineering, ensuring that every pixel is perfect and every interaction is smooth.
            My focus is on speed, adaptability, and delivering high-quality results.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-[0_0_15px_rgba(124,58,237,0.2)] transition-all group"
            >
              <skill.icon className="w-10 h-10 mb-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
