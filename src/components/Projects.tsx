"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, FolderOpen } from "lucide-react";
import Link from "next/link";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  video: string;
}

interface ProjectsProps {
  data: ProjectItem[];
}

export default function Projects({ data }: ProjectsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>
      </div>

      {/* Slider with side buttons */}
      <div className="relative max-w-7xl mx-auto">
        {/* Left button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-md border border-foreground/20 flex items-center justify-center text-foreground/70 hover:bg-foreground/20 hover:text-foreground transition-all"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Right button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-md border border-foreground/20 flex items-center justify-center text-foreground/70 hover:bg-foreground/20 hover:text-foreground transition-all"
        >
          <ChevronRight size={20} />
        </button>

      {/* Horizontal slider */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-6 px-12 md:px-16 snap-x snap-mandatory"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >

        {data.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="snap-start shrink-0 w-[340px] md:w-[400px]"
          >
            <Link href={`/projects/${project.id}`}>
              <div
                className="group rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Thumbnail / Video area */}
                <div className="relative aspect-video bg-secondary overflow-hidden">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className={`w-full h-full object-cover transition-opacity duration-300 ${
                        hoveredId === project.id && project.video
                          ? "opacity-0"
                          : "opacity-100"
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FolderOpen className="text-muted" size={48} />
                    </div>
                  )}

                  {/* Video overlay on hover */}
                  {project.video && hoveredId === project.id && (
                    <video
                      src={project.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Info below thumbnail */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted line-clamp-2 mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded-md bg-primary/10 text-primary border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-0.5 text-xs rounded-md bg-secondary text-muted">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}

      </div>
      </div>
    </section>
  );
}
