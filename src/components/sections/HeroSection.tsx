import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 md:pt-0"
    >
      <div className="max-w-5xl mx-auto">
        {/* Asymmetric layout container */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Main content - offset to the left */}
          <div className="lg:col-span-8 lg:col-start-1">
            {/* Greeting with stagger animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4"
            >
              <span className="text-primary font-mono text-sm tracking-widest uppercase">
                Hello, I'm
              </span>
            </motion.div>

            {/* Name with creative styling */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-[0.9]"
            >
              <span className="block">Harsh</span>
              <span className="block gradient-text">Agarwal</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-xl mb-8"
            >
              Full Stack Developer crafting{" "}
              <span className="text-foreground font-medium">
                beautiful digital experiences
              </span>{" "}
              with modern technologies
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="group relative px-8 py-4 overflow-hidden rounded-lg font-medium transition-all duration-300"
              >
                <span className="absolute inset-0 bg-primary" />
                <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative text-primary-foreground">
                  View My Work
                </span>
              </a>
              <a
                href="#contact"
                className="group px-8 py-4 rounded-lg font-medium border border-border hover:border-primary/50 transition-all duration-300 hover:bg-primary/5"
              >
                Get In Touch
              </a>
            </motion.div>
          </div>

          {/* Floating decorative element */}
          <motion.div
            className="hidden lg:block lg:col-span-4 lg:col-start-9"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ width: 250, height: 250 }}
              />
              {/* Inner glow */}
              <div
                className="rounded-full glow animate-pulse-glow"
                style={{
                  width: 200,
                  height: 200,
                  margin: 25,
                  background:
                    "radial-gradient(circle, hsl(var(--primary) / 0.2) 0%, transparent 70%)",
                }}
              />
              {/* Code symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-mono gradient-text">{"</>"}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs font-mono tracking-widest uppercase">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
