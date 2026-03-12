"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

interface FooterProps {
  contact: {
    email: string;
    github: string;
    linkedin: string;
  };
  name: string;
}

export default function Footer({ contact, name }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold text-primary">
              {name.split(" ")[0]}
              <span className="text-accent">.</span>
            </p>
            <p className="text-sm text-muted mt-1">
              Built with Next.js & Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary text-muted hover:text-foreground hover:bg-border transition-all"
            >
              <Github size={20} />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary text-muted hover:text-foreground hover:bg-border transition-all"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="p-2 rounded-lg bg-secondary text-muted hover:text-foreground hover:bg-border transition-all"
            >
              <Mail size={20} />
            </a>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-all"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} {name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
