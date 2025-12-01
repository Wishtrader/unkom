import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { HeroScene } from "@/components/3d/hero-scene"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
      <HeroScene />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter mb-6">
              Frontend & <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">UI Developer</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Creating responsive layouts, smooth animations, and integrating pixel-perfect designs.
            Specializing in React, Next.js, and modern web technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              size="lg" 
              className="w-full sm:w-auto group" 
              variant="default"
              asChild
            >
              <a className='text-white' href="#contact">
                Contact Me
                <ArrowRight className="ml-2 text-white h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="secondary" 
              className="w-full sm:w-auto"
              asChild
            >
              <a href="#work" className='text-white'>View Portfolio</a>
            </Button>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-muted-foreground rounded-full animate-scroll" />
        </div>
      </motion.div>
    </section>
  )
}
