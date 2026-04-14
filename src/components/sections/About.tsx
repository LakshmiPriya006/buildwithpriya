"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Brain, Rocket, Coffee } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <Code2 className="h-6 w-6 text-blue-500" />,
      title: "Full-Stack Engineering",
      description: "Building end-to-end applications from responsive frontend interfaces to robust backend architectures."
    },
    {
      icon: <Brain className="h-6 w-6 text-purple-500" />,
      title: "Problem Solving",
      description: "Strong foundation in Data Structures and Algorithms with a 95.15 percentile in JEE Mains."
    },
    {
      icon: <Rocket className="h-6 w-6 text-emerald-500" />,
      title: "Innovation Mindset",
      description: "Constantly exploring new technologies, AI-driven solutions, and pushing the boundaries of web development."
    },
    {
      icon: <Coffee className="h-6 w-6 text-orange-500" />,
      title: "Continuous Learner",
      description: "Dedicated to continuous growth, translating complex requirements into elegant, user-centric solutions."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="About Me" 
          subtitle="My journey, mindset, and what drives me to build great software."
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-heading font-semibold">Designing the Future, <br/><span className="text-gradient">One Line of Code at a Time.</span></h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am an enthusiastic Computer Science student at Nxtwave Institute of Advanced Technologies. My journey began with a curiosity about how things work on the internet, which quickly evolved into a passion for building scalable and polished web applications.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              With expertise spanning the MERN stack, Next.js, and TypeScript, I don't just write code—I craft products. I thrive on creating seamless user experiences and tackling tough engineering challenges. Whether it's optimizing a backend pipeline or perfecting a micro-interaction on the frontend, I approach every task with a product-owner mindset.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover:bg-white/5 transition-colors border border-border/50"
              >
                <div className="bg-background/50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h4 className="font-heading font-semibold text-lg mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
