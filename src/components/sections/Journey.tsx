"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export function Journey() {
  const steps = [
    {
      type: "education",
      title: "Computer Science Engineering",
      subtitle: "Nxtwave Institute of Advanced Technologies",
      date: "2024 - Present",
      description: "Pursuing deep technical knowledge in core CS fundamentals, algorithms, and modern web application development.",
      icon: <GraduationCap className="h-5 w-5 text-blue-500" />
    },
    {
      type: "achievement",
      title: "JEE Mains - 95.15 Percentile",
      subtitle: "National Level Competitive Exam",
      date: "2024",
      description: "Demonstrated strong analytical and problem-solving skills, securing a high rank among over a million candidates.",
      icon: <Award className="h-5 w-5 text-yellow-500" />
    },
    {
      type: "achievement",
      title: "AP EAPCET - Rank Under 5000",
      subtitle: "State Level Engineering Entrance Exam",
      date: "2024",
      description: "Secured a top-tier rank, paving the way for advanced studies in Computer Science.",
      icon: <Award className="h-5 w-5 text-purple-500" />
    }
  ];

  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="My Journey" 
          subtitle="Education, milestones, and the path to becoming a full-stack engineer."
        />

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border/50 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-12 h-12 rounded-full glass flex items-center justify-center transform -translate-x-1/2 border-2 border-background z-10 shadow-lg mt-0 md:mt-2">
                    {step.icon}
                  </div>

                  {/* Content Card */}
                  <div className={`ml-20 md:ml-0 md:w-1/2 ${
                    isEven ? "md:pl-12" : "md:pr-12 text-left md:text-right"
                  }`}>
                    <div className="glass p-6 rounded-2xl border border-border/50 hover:bg-white/5 transition-colors relative group">
                      {/* Arrow */}
                      <div className={`hidden md:block absolute top-6 w-4 h-4 glass border-border/50 transform rotate-45 ${
                        isEven ? "-left-2 border-b-0 border-r-0" : "-right-2 border-t-0 border-l-0"
                      }`} />
                      
                      <span className="text-sm font-bold text-primary mb-2 block">{step.date}</span>
                      <h4 className="text-xl font-heading font-bold mb-1">{step.title}</h4>
                      <span className="text-sm font-medium text-muted-foreground block mb-3">{step.subtitle}</span>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
