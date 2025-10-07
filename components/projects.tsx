"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "SahelWork — Freelancer Business Management SaaS",
    description:
      "All-in-one SaaS platform designed for freelancers to manage clients, proposals, quotes, projects, invoices, contracts, payments, and analytics. It features real-time notifications, rich-text editing, PDF generation, and subscription-based billing via LemonSqueezy.",
    stack:
      "Next.js, TypeScript, Drizzle ORM, PostgreSQL, LemonSqueezy API, Clerk Auth, TailwindCSS, ShadCN UI, and Vercel.",
    liveDemo: true,
    github: true,
  },
  // {
  //   title: "Dashboard App",
  //   description:
  //     "Scalable Dashboard App with CRUD operations that manages bookings, users, guests, and services.",
  //   stack: "React, Supabase, Vercel",
  //   liveDemo: true,
  //   github: false,
  // },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-lg border-slate-800 p-6 rounded-2xl shadow-xl hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 h-full flex flex-col">
                  <h3 className="text-xl font-bold text-slate-200 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="mb-4">
                    <p className="text-sm text-slate-400 mb-2">Tech Stack:</p>
                    <p className="text-sm text-slate-300">{project.stack}</p>
                  </div>
                  <div className="flex gap-3">
                    {project.liveDemo && (
                      <Link
                        href={"https://www.sahelwork.com"}
                        className="bg-gradient-to-r from-blue-500 py-1 text-sm px-3 rounded-md flex flex-row items-center  border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </Link>
                    )}
                    {project.github && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
