import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getExperience, type Experience } from "@/lib/data";
import { useState, useEffect } from "react";

export function ExperienceSection() {
  const { ref, isInView } = useScrollAnimation();
  const [experience, setExperience] = useState<Experience[]>([]);

  useEffect(() => {
    setExperience(getExperience());
  }, []);

  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-20">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">
              Career Journey
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              Work <span className="gradient-text">Experience</span>
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20 transform md:-translate-x-1/2" />

            {experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative grid md:grid-cols-2 gap-8 mb-12 ${
                  index % 2 === 0 ? "" : "md:direction-rtl"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 top-6 glow z-10" />

                {/* Content card - alternating sides */}
                <div
                  className={`md:col-span-1 ${
                    index % 2 === 0
                      ? "md:col-start-1 md:pr-12 md:text-right"
                      : "md:col-start-2 md:pl-12"
                  } pl-8 md:pl-0`}
                >
                  <div className="glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group">
                    {/* Period badge */}
                    <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-mono mb-4">
                      {exp.period}
                    </span>

                    {/* Role & Company */}
                    <h3 className="text-xl font-display font-bold mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-medium mb-4">{exp.company}</p>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className={`text-sm text-muted-foreground flex items-start gap-2 ${
                            index % 2 === 0 ? "md:flex-row-reverse" : ""
                          }`}
                        >
                          <span className="text-primary mt-1">▹</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty column for alternating layout */}
                <div className="hidden md:block" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
