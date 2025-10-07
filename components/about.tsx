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
            <p className="text-lg text-slate-300 leading-relaxed text-center">
              Passionate developer with expertise in building scalable web
              applications and creating innovative solutions.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
