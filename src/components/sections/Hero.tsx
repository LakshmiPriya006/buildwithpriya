"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Download, ArrowRight } from "lucide-react";
import { HeroBackground } from "@/components/ui/HeroBackground";

export function Hero() {
  const [text, setText] = React.useState("");
  const fullText = "Full-Stack Developer & Designer";
  
  React.useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i + 1));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      <HeroBackground />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-block mb-4 px-3 py-1 rounded-full glass border text-sm font-medium text-primary">
              Available for hire
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight mb-4">
              Hi, I&apos;m <br />
              <span className="text-gradient">Lakshmi Priya.</span>
            </h1>
            <div className="h-8 md:h-10 mb-6">
              <p className="text-xl md:text-2xl font-medium text-muted-foreground">
                {text}
                <span className="animate-pulse">|</span>
              </p>
            </div>
            <p className="text-lg text-muted-foreground max-w-[600px] mb-8 mx-auto lg:mx-0">
              Passionate about building scalable web applications, solving real-world problems, and exploring AI-driven solutions. Let&apos;s design the future with tech.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <motion.a 
                href="#projects"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 h-11 px-8 w-full sm:w-auto"
              >
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </motion.a>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto"
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = '/resume.pdf';
                  a.download = 'resume.pdf';
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                }}
              >
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 opacity-20 blur-3xl animate-pulse" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-1">
                <div className="h-full w-full rounded-full bg-background overflow-hidden relative border-4 border-background">
                  {/* Note: The user should place their image at public/profile.jpg */}
                  <Image 
                    src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1776171142/Gemini_Generated_Image_4dqh5s4dqh5s4dqh_hapecp.png" 
                    alt="Lakshmi Priya"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
