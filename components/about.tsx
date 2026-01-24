"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 px-4" id="about">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>

          <Card className="bg-slate-900/50 backdrop-blur-lg border-slate-800 p-8 rounded-2xl shadow-xl">
            <p className="text-lg text-slate-300 leading-relaxed text-center mb-4">
              I&apos;m a self-taught Web Developer with 2 years of hands-on
              experience building modern web applications and SaaS products. I
              focus on writing clean, maintainable code and delivering reliable
              solutions that solve real business problems.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed text-center mb-4">
              I&apos;ve built a full-stack SaaS platform from scratch, including
              features such as authentication, subscriptions, dashboards, and
              AI-powered workflows. I&apos;ve also worked on multiple business
              websites, including e-commerce and multilingual projects booking
              systems.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
