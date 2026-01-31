import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { getProjects, type Project } from "@/lib/data";
import { useState, useEffect } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

export function ProjectsSection() {
  const { ref, isInView } = useScrollAnimation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.techStack.includes(filter));

  return (
    <section id="projects" className="py-32 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 gradient-bg opacity-30" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="grid lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-6">
              <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">
                Featured Work
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">
                Projects I've
                <span className="gradient-text block">Built</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 flex items-end">
              <p className="text-muted-foreground text-lg">
                A selection of projects that showcase my skills and passion for
                creating impactful digital solutions.
              </p>
            </div>
          </div>

          {/* Projects Carousel */}
          <div className="relative px-4 md:px-12">
            <Carousel
              setApi={setApi}
              opts={{
                align: "center",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4 py-12">
                {filteredProjects.map((project, index) => {
                  const isActive = index === current;
                  return (
                    <CarouselItem
                      key={project.id}
                      className="pl-4 md:basis-2/3 lg:basis-1/2"
                    >
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 30 }}
                        animate={
                          isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                        }
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`group relative overflow-hidden rounded-2xl glass h-full flex flex-col border-white/10 transition-all duration-500 ease-out ${isActive
                            ? "scale-105 opacity-100 shadow-2xl ring-1 ring-white/20 z-10"
                            : "scale-90 opacity-40 blur-[1px] hover:opacity-60 hover:scale-95 hover:blur-0"
                          }`}
                      >
                        {/* Project image */}
                        <div className="relative overflow-hidden aspect-video">
                          <img
                            src={project.image}
                            alt={project.title}
                            className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? "scale-100 group-hover:scale-110" : "scale-100"
                              }`}
                          />
                          {/* Overlay on hover */}
                          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                          {/* Quick links - appear on hover */}
                          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 glass rounded-full hover:bg-primary/20 transition-colors"
                              >
                                <Github className="w-5 h-5" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 glass rounded-full hover:bg-primary/20 transition-colors"
                              >
                                <ExternalLink className="w-5 h-5" />
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                          {project.featured && (
                            <Badge className="mb-3 bg-primary/20 text-primary border-none">
                              Featured
                            </Badge>
                          )}
                          <h3 className="text-xl font-display font-bold mb-2 group-hover:text-primary transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                            {project.description}
                          </p>

                          {/* Tech stack */}
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-1 text-xs font-mono bg-secondary rounded-md text-muted-foreground"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious className="left-0 md:-left-12 bg-background/50 text-foreground border-white/10 hover:bg-primary hover:text-white" />
              <CarouselNext className="right-0 md:-right-12 bg-background/50 text-foreground border-white/10 hover:bg-primary hover:text-white" />
            </Carousel>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
