"use client";

import { useEffect, useState } from "react";
import {
  Sparkles,
  User,
  GraduationCap,
  Wrench,
  Briefcase,
  FolderOpen,
  Mail,
} from "lucide-react";
import Link from "next/link";

interface ContentData {
  hero: Record<string, unknown>;
  about: Record<string, unknown>;
  education: unknown[];
  skills: Record<string, string[]>;
  experience: unknown[];
  projects: unknown[];
  contact: Record<string, string>;
}

const sections = [
  { key: "hero", label: "Hero Section", icon: Sparkles, href: "/admin/hero", color: "text-purple-400", bg: "bg-purple-500/20" },
  { key: "about", label: "About", icon: User, href: "/admin/about", color: "text-blue-400", bg: "bg-blue-500/20" },
  { key: "education", label: "Education", icon: GraduationCap, href: "/admin/education", color: "text-yellow-400", bg: "bg-yellow-500/20" },
  { key: "skills", label: "Skills", icon: Wrench, href: "/admin/skills", color: "text-green-400", bg: "bg-green-500/20" },
  { key: "experience", label: "Experience", icon: Briefcase, href: "/admin/experience", color: "text-orange-400", bg: "bg-orange-500/20" },
  { key: "projects", label: "Projects", icon: FolderOpen, href: "/admin/projects", color: "text-cyan-400", bg: "bg-cyan-500/20" },
  { key: "contact", label: "Contact Info", icon: Mail, href: "/admin/contact", color: "text-pink-400", bg: "bg-pink-500/20" },
];

export default function AdminDashboard() {
  const [content, setContent] = useState<ContentData | null>(null);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((d) => setContent(d.data));
  }, []);

  const getItemCount = (key: string): string => {
    if (!content) return "...";
    const val = content[key as keyof ContentData];
    if (Array.isArray(val)) return `${val.length} items`;
    if (typeof val === "object" && val !== null) return `${Object.keys(val).length} fields`;
    return "—";
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted mt-2">
          Manage your portfolio content from here.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link
              key={sec.key}
              href={sec.href}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all group"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className={`p-3 rounded-lg ${sec.bg}`}>
                  <Icon className={sec.color} size={22} />
                </div>
                <div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">
                    {sec.label}
                  </h3>
                  <p className="text-sm text-muted">{getItemCount(sec.key)}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
