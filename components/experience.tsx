"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            💻 Work Experience
          </h2>

          <Card className="bg-slate-900/50 backdrop-blur-lg border-slate-800 p-8 rounded-2xl shadow-xl hover:border-blue-500/50 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-200 mb-2">
                  Full stack Developer (Freelance / Contract)
                </h3>
                <p className="text-slate-400 mb-4">
                  Remote • Jan 2025 - Present
                </p>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>
                      Built full-stack web applications and SaaS products using
                      React, Next.js, TypeScript, TailwindCSS, and
                      PostgreSQL/Drizzle ORM and more tools
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>
                      Developed dynamic user interfaces with JavaScript (ES6+),
                      HTML, and CSS
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>
                      Integrated RESTful APIs, payment systems, and AI-powered
                      workflows (Groq API, Vapi, n8n) to automate tasks and
                      improve efficiency.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">•</span>
                    <span>
                      Delivered business websites and e-commerce solutions using
                      WordPress, WooCommerce, and multilingual setups for
                      clients.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
