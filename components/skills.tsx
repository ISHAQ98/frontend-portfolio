"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";

const skills = [
  // Frontend
  "HTML",
  "CSS",
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",

  // Backend & APIs
  "RESTful APIs",
  "Supabase",
  "Prisma, Drizzle ORM",
  "DB Neon",

  // AI & Automation
  " (LLM Integration)",
  "AI-powered workflows",
  "Vapi API integrations",
  "n8n workflow automation",
  "Prompt-based features",

  // CMS & E-commerce
  "WordPress",
  "WooCommerce",
  "Multilingual Websites",
  "Booking Systems",

  // Cloud & Deployment
  "AWS",
  "Vercel",

  // Tools & Workflow
  "Git",
  "GitHub",
  "Docker",
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            💼 Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-lg border-slate-800 p-6 rounded-xl hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 text-center">
                  <p className="text-slate-200 font-medium">{skill}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
