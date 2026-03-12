"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Code2,
  Wrench,
} from "lucide-react";

interface SkillsProps {
  data: {
    frontend: string[];
    backend: string[];
    languages: string[];
    tools: string[];
  };
}

const categoryConfig = [
  {
    key: "frontend",
    label: "Frontend",
    icon: Monitor,
    gradient: "from-blue-500/20 to-purple-500/20",
    iconColor: "text-blue-400",
    borderColor: "hover:border-blue-500/50",
  },
  {
    key: "backend",
    label: "Backend",
    icon: Server,
    gradient: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
    borderColor: "hover:border-green-500/50",
  },
  {
    key: "languages",
    label: "Languages",
    icon: Code2,
    gradient: "from-orange-500/20 to-red-500/20",
    iconColor: "text-orange-400",
    borderColor: "hover:border-orange-500/50",
  },
  {
    key: "tools",
    label: "Tools & Platforms",
    icon: Wrench,
    gradient: "from-cyan-500/20 to-teal-500/20",
    iconColor: "text-cyan-400",
    borderColor: "hover:border-cyan-500/50",
  },
];

export default function Skills({ data }: SkillsProps) {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {categoryConfig.map((cat, idx) => {
            const Icon = cat.icon;
            const skills = data[cat.key as keyof typeof data] || [];
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`p-6 rounded-xl border border-border bg-card ${cat.borderColor} transition-all group`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`p-2.5 rounded-lg bg-gradient-to-br ${cat.gradient}`}
                  >
                    <Icon className={cat.iconColor} size={22} />
                  </div>
                  <h3 className="text-lg font-semibold">{cat.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-muted border border-border group-hover:border-border/80 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
