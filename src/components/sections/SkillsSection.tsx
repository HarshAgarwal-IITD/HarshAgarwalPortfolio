import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getSkills, type Skill } from "@/lib/data";
import { useState, useEffect } from "react";

const categoryLabels: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools & DevOps",
  other: "Other",
};

const categoryColors: Record<Skill["category"], string> = {
  frontend: "from-primary to-pink-500",
  backend: "from-accent to-blue-500",
  tools: "from-green-400 to-emerald-500",
  other: "from-orange-400 to-amber-500",
};

import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SkillsSection() {
  const { ref, isInView } = useScrollAnimation();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [activeCategory, setActiveCategory] = useState<Skill["category"] | "all">("all");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setSkills(getSkills());
  }, []);

  const categories: (Skill["category"] | "all")[] = [
    "all",
    "frontend",
    "backend",
    "tools",
    "other",
  ];

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const displayedSkills = showAll ? filteredSkills : filteredSkills.slice(0, 9);

  return (
    <section id="skills" className="py-32 px-6 relative">
      {/* Background accent */}
      <div className="absolute inset-0 gradient-bg opacity-50" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header - Asymmetric */}
          <div className="grid lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-5">
              <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">
                Skills & Expertise
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">
                My Technical
                <span className="gradient-text block">Arsenal</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-7 flex items-end">
              <p className="text-muted-foreground text-lg">
                A comprehensive toolkit of technologies I use to bring ideas to
                life. From frontend frameworks to backend systems.
              </p>
            </div>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "glass hover:bg-secondary"
                  }`}
              >
                {category === "all" ? "All Skills" : categoryLabels[category]}
              </button>
            ))}
          </div>

          {/* Skills grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            layout
          >
            {displayedSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-lg">
                    {skill.name}
                  </h3>
                  <span className="text-sm text-muted-foreground font-mono">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${categoryColors[skill.category]}`}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
                  />
                </div>

                {/* Category badge */}
                <div className="mt-4">
                  <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                    {categoryLabels[skill.category]}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Show More Button */}
          {filteredSkills.length > 9 && (
            <div className="flex justify-center mt-12">
              <Button
                variant="outline"
                onClick={() => setShowAll(!showAll)}
                className="group glass hover:bg-primary/10 border-white/10"
              >
                {showAll ? (
                  <>
                    Show Less <ChevronUp className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1" />
                  </>
                ) : (
                  <>
                    Show More <ChevronDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
                  </>
                )}
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
