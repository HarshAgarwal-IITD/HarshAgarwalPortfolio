import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function AboutSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-12 items-center"
        >
          {/* Image - Asymmetric positioning */}
          <motion.div
            className="lg:col-span-5 lg:col-start-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              {/* Main image container */}
              <div className="relative overflow-hidden rounded-2xl">
                <img
                 src="/profileImage.jpg"
                  alt="Profile"
                  className="w-full object-cover aspect-[4/5]"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Floating accent box */}
              <motion.div
                className="absolute -bottom-6 -right-6 glass rounded-xl p-4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-3xl font-display font-bold gradient-text">
                  2+
                </div>
                <div className="text-sm text-muted-foreground">
                  Years Experience
                </div>
              </motion.div>

              {/* Background decorative element */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/20 rounded-2xl -z-10" />
            </div>
          </motion.div>

          {/* Content - Offset to the right */}
          <motion.div
            className="lg:col-span-6 lg:col-start-7"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {/* Section label */}
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">
              About Me
            </span>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Turning ideas into
              <span className="gradient-text block">digital reality</span>
            </h2>

            {/* Description */}
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                I'm a passionate Full Stack Developer with a love for creating
                elegant solutions to complex problems. With over 2 years of
                experience, I specialize in building scalable web applications
                that deliver exceptional user experiences.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with
                the developer community.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-display font-bold text-foreground">
                  50+
                </div>
                <div className="text-sm text-muted-foreground">
                  Projects Completed
                </div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-foreground">
                  30+
                </div>
                <div className="text-sm text-muted-foreground">
                  Happy Clients
                </div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-foreground">
                  15+
                </div>
                <div className="text-sm text-muted-foreground">
                  Tech Stack
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
