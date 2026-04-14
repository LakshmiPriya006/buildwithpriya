"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Briefcase, Code, Sparkles, Building2, Calendar } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      role: "Software Developer Intern",
      company: "Dioxe",
      date: "Present",
      description: "Developing highly scalable application features and enhancing system architecture. Collaborating with cross-functional teams to integrate robust web solutions and elevate end-user performance.",
      icon: <Code className="h-5 w-5 text-white" />,
      color: "from-blue-600 to-cyan-400",
      shadow: "shadow-blue-500/20"
    },
    {
      role: "Automations Intern",
      company: "NxtWave",
      date: "Past",
      description: "Automated manual operational workflows and internal processes, drastically cutting down execution time. Engineered scripts and integrated tools to optimize data handling and reporting.",
      icon: <Briefcase className="h-5 w-5 text-white" />,
      color: "from-purple-600 to-pink-500",
      shadow: "shadow-purple-500/20"
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionHeading 
          title="Professional Experience" 
          subtitle="Real-world industry experience driving impactful solutions."
        />

        <div className="max-w-3xl mx-auto flex flex-col gap-6 mt-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, type: "spring", bounce: 0.4 }}
              className="group relative rounded-2xl bg-background/50 border border-border/50 p-1 hover:border-primary/50 transition-all duration-500"
            >
              {/* Dynamic Animated Glow Behind Card */}
              <div 
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-20 transition-opacity duration-700 blur-xl -z-10`} 
              />
              
              <div className="relative h-full glass rounded-xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center overflow-hidden">
                 
                {/* Decorative background element overlay */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:bg-primary/5 transition-colors duration-500" />

                {/* Left: Icon & Company Info */}
                <div className="flex flex-row md:flex-col items-center md:items-start gap-4 md:min-w-[180px]">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${exp.color} shadow-lg ${exp.shadow} group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500`}>
                    {exp.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-foreground font-semibold text-lg">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      {exp.company}
                    </div>
                    <div className="flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-widest pl-0.5">
                      <Calendar className="w-3 h-3" />
                      {exp.date}
                    </div>
                  </div>
                </div>

                {/* Vertical Divider (Desktop only) */}
                <div className="hidden md:block w-px h-16 bg-border/50" />

                {/* Right: Role & Description */}
                <div className="flex-1 relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent/80 border border-border/50 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    <Sparkles className="w-3 h-3 text-primary" /> Internship
                  </div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-500">
                    {exp.role}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mix-blend-plus-lighter">
                    {exp.description}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
