"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Internshala Platform",
    category: "Full Stack",
    problem: "Job seekers often face cluttered, unresponsive interfaces across different job boards when searching for internships.",
    solution: "A complete, full-stack clone of the Internshala platform, engineered from the ground up using Next.js, MongoDB, and TypeScript to ensure a seamless web experience.",
    impact: "Demonstrates high-performance web development skills by delivering a scalable, server-managed platform for discovering opportunities.",
    tech: ["Next.js", "MongoDB", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/LakshmiPriya006/Internshala",
    live: "#",
    image: "/project-internshala.jpg", // Placeholder
  },
  {
    id: 2,
    title: "Course Selling Application",
    category: "Full Stack",
    problem: "Many e-learning solutions compromise on digital aesthetics and force course creators into rigid, inflexible platforms.",
    solution: "Developed 'CoursePlatform', a full-stack e-learning environment featuring a sleek, dark UI engineered with React and Tailwind CSS. Built with dedicated role-based access control.",
    impact: "Provides an admin dashboard for effortless course management and a deeply personalized, immersive space for students to access purchased materials.",
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    github: "https://github.com/LakshmiPriya006/CourseSellingApplication",
    live: "#",
    image: "/project-courses.jpg", // Placeholder
  },
  {
    id: 3,
    title: "Task Manager (Trello Clone)",
    category: "Full Stack",
    problem: "Existing project tools can be overly complex for simple personal tasks.",
    solution: "TaskManager is a Trello-inspired web application built with Next.js, MongoDB & TypeScript to help individuals and teams organize their projects visually and streamline their tasks.",
    impact: "Enhances productivity through intuitive UI and zero-latency state updates.",
    tech: ["Next.js", "MongoDB", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/LakshmiPriya006/TaskManager",
    live: "#",
    image: "/project-trello.jpg", // Placeholder
  },
];

export function Projects() {
  const [filter, setFilter] = React.useState("All");
  const filters = ["All", "Full Stack", "Frontend"];

  const filteredProjects = projects.filter((p) => 
    filter === "All" ? true : p.category === filter
  );

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Real-world problems, solved through scalable engineering and intuitive design."
        />

        <div className="flex justify-center items-center space-x-2 md:space-x-4 mb-12">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              onClick={() => setFilter(f)}
              className="rounded-full px-6"
            >
              {f}
            </Button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group glass rounded-2xl overflow-hidden border border-border/50 flex flex-col h-full"
              >
                <div className="relative h-48 w-full bg-accent/50 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
                  {/* Decorative background since we don't have images yet */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-primary/20 text-primary-foreground backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading text-2xl font-bold mb-4">{project.title}</h3>
                  
                  <div className="space-y-3 mb-6 flex-1">
                    <div>
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Problem</span>
                      <p className="text-sm dark:text-gray-300 mt-1">{project.problem}</p>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Solution</span>
                      <p className="text-sm dark:text-gray-300 mt-1">{project.solution}</p>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Impact</span>
                      <p className="text-sm dark:text-gray-300 mt-1">{project.impact}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 bg-accent/50 rounded-md text-foreground">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                    <motion.a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github mr-2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                      Code
                    </motion.a>
                    <motion.a 
                      href={project.live} 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 h-9 px-3"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
