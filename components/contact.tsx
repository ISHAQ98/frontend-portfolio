"use client";

import type React from "react";
import emailjs from "@emailjs/browser";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Instagram, Linkedin, Mail, Youtube } from "lucide-react";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs
      .send(
        "service_p5m2obh", // from EmailJS
        "template_0vd1zeu", // from EmailJS
        formData,
        "umhyL5eJS_ZARooIm" // from EmailJS
      )
      .then(
        (result) => {
          setStatus("Message sent successfully! ✅");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          setStatus("Oops! Something went wrong ❌");
        }
      );
  };

  return (
    <section ref={ref} id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Contact Me
          </h2>

          <Card className="bg-slate-900/50 backdrop-blur-lg border-slate-800 p-8 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="bg-slate-800/50 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:border-blue-500"
                required
              />
              <Input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="bg-slate-800/50 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:border-blue-500"
                required
              />
              <Textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={5}
                className="bg-slate-800/50 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:border-blue-500 resize-none"
                required
              />
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg shadow-blue-500/50"
              >
                Send Message
              </Button>
            </form>
            {status && (
              <p className="mt-4 text-center text-sm text-green-400">
                {status}
              </p>
            )}

            <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-slate-800">
              <a
                href="https://github.com/ishaq98"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700 transition-colors"
              >
                <Github className="h-6 w-6 text-slate-300" />
              </a>
              <a
                href="https://linkedin.com/in/ishaq-zinelabidine"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700 transition-colors"
              >
                <Linkedin className="h-6 w-6 text-slate-300" />
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/ishaq.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700 transition-colors"
                title="Instagram"
              >
                <Instagram className="h-6 w-6 text-slate-300" />
              </a>
              <a
                href="https://www.youtube.com/@solowebwiz" // replace with your channel link
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700 transition-colors"
                title="YouTube Channel"
              >
                <Youtube className="h-6 w-6 text-slate-300" />
              </a>
              <a
                href="mailto:zinelabidine98@gmail.com"
                className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700 transition-colors"
              >
                <Mail className="h-6 w-6 text-slate-300" />
              </a>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
