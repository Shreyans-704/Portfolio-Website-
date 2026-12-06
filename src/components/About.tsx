"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import MarqueeStrip from "./MarqueeStrip";

export default function About() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={container} className="w-full relative border-t border-white/5 overflow-hidden">
      <MarqueeStrip words={["CURIOUS MIND", "CLEAN CODE", "PURPOSEFUL DESIGN", "SYSTEMS THINKER", "ALWAYS LEARNING", "HUMAN-CENTERED", "SCALABLE BY DEFAULT"]} />
      <div className="py-16 md:py-32 lg:py-40 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* ============================================================
            MOBILE — compact About per reference design: heading + paragraph
           ============================================================ */}
        <div className="md:hidden space-y-5">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white">
            About
          </h2>
          <p className="text-base md:text-lg text-gray-400 font-light leading-[1.7]">
            I'm an AI-native software developer who enjoys building useful products, automating workflows, and exploring backend systems, AI/ML, and developer tools. I like understanding how things work under the hood and contributing to open-source software.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="https://github.com/Shreyans-704"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-200 text-xs font-medium hover:bg-white/10 transition-colors"
            >
              GitHub Profile
            </a>
            <a
              href="https://linkedin.com/in/Shreyans-Jaiswal"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-200 text-xs font-medium hover:bg-white/10 transition-colors"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>

        {/* ============================================================
            DESKTOP — existing two-column layout (untouched >= md)
           ============================================================ */}
        <div className="hidden md:flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Left Text Side */}
          <div className="lg:w-1/2 basis-1/2 space-y-8 relative">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              About Me
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light leading-[1.8] tracking-normal">
              I'm an IT undergraduate at <span className="text-white font-medium">NIT Jalandhar</span>, focused on building scalable digital systems that combine performance, security, and clean design.
            </p>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 font-light leading-[1.8] tracking-normal">
              Currently, I'm gaining real-world experience through internships at <span className="text-white font-medium">Engineers India Limited (EIL)</span> and <span className="text-white font-medium">Conscendo Technologies</span> (a Salesforce Summit Partner), where I work on practical, enterprise-level solutions and modern development workflows.
            </p>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 font-light leading-[1.8] tracking-normal">
              My approach to engineering is simple — build systems that are fast, reliable, and actually useful. Whether it's developing backend services, working with cloud platforms, or crafting responsive user interfaces, I focus on creating solutions that are both efficient and user-centric.
            </p>
            
            <div className="pt-6 border-t border-white/10 mt-8">
              <h3 className="text-white font-medium uppercase tracking-widest text-sm mb-4">Interests & Domains</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {["AI Systems","Backend Engineering","Real-Time Systems","Cloud & DevOps","RAG & LLM Applications","Full-Stack Web Development","Performance Optimization"].map(interest => (
                  <span key={interest} className="px-3 sm:px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-300 text-xs sm:text-sm font-medium hover:bg-white/10 transition-colors cursor-default backdrop-blur-md">
                    {interest}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-5">
                <a
                  href="https://github.com/Shreyans-704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-200 text-xs sm:text-sm font-medium hover:bg-white/10 transition-colors backdrop-blur-md"
                >
                  GitHub: @Shreyans-704
                </a>
                <a
                  href="https://linkedin.com/in/Shreyans-Jaiswal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-200 text-xs sm:text-sm font-medium hover:bg-white/10 transition-colors backdrop-blur-md"
                >
                  LinkedIn: Shreyans Jaiswal
                </a>
              </div>
            </div>
          </div>

          {/* Right Image Side */}
          <div className="lg:w-1/2 basis-1/2 relative w-full max-w-[320px] md:max-w-[400px] lg:max-w-none mx-auto aspect-square flex justify-center items-center order-first lg:order-last">
            {/* Soft backdrop glow to match image */}
            <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
            
            <motion.div style={{ y: imgY }} className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(59,130,246,0.12)] bg-[#0a0a0c]">
              <Image 
                src="/profile.webp" 
                alt="Shreyans Jaiswal — Software Engineer and AI Developer" 
                fill 
                className="object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 1px, (max-width: 1280px) 45vw, 560px"
              />
              {/* Subtle gradient overlay at the bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0a0c]/60 to-transparent" />
            </motion.div>
          </div>

        </div>
      </div>
      </div>
    </section>
  );
}
