"use client";

import { motion } from "framer-motion";
import { User, Sparkles } from "lucide-react";

interface AboutProps {
  data: {
    description: string;
    highlights: string[];
  };
  education: {
    id: string;
    institution: string;
    degree: string;
    location: string;
    startDate: string;
    endDate: string;
  }[];
}

export default function About({ data, education }: AboutProps) {
  return (
    <section id="about" className="py-20 bg-card/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/20">
                <User className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Who I Am</h3>
            </div>
            <p className="text-muted leading-relaxed mb-8">{data.description}</p>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-accent/20">
                <Sparkles className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Highlights</h3>
            </div>
            <ul className="space-y-3">
              {data.highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-muted">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
                >
                  <h4 className="text-lg font-semibold">{edu.institution}</h4>
                  <p className="text-primary text-sm mt-1">{edu.degree}</p>
                  <div className="flex items-center justify-between mt-3 text-sm text-muted">
                    <span>{edu.location}</span>
                    <span>
                      {edu.startDate} — {edu.endDate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
