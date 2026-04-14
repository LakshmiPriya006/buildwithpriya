"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "Next.js", level: 90 },
      { name: "React", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Redux", level: 80 },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "SQLite", level: 75 },
    ],
  },
  {
    title: "Languages & Core Concepts",
    skills: [
      { name: "C++", level: 85 },
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 95 },
      { name: "Data Structures & Algorithms", level: 90 },
      { name: "HTML & CSS", level: 95 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-accent/20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Technical Arsenal" 
          subtitle="A comprehensive overview of my technological proficiency and tools I use to build."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIdx) => (
            <motion.div
              key={categoryIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIdx * 0.2 }}
              className="glass p-8 rounded-2xl flex flex-col"
            >
              <h3 className="font-heading text-xl font-semibold mb-6 flex items-center">
                <div className="w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mr-4 rounded-full" />
                {category.title}
              </h3>
              
              <div className="space-y-6 flex-1">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-2 font-medium">
                      <span>{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-background/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + idx * 0.1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
