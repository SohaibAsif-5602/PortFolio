import { notFound } from "next/navigation";
import content from "@/data/content.json";
import ProjectDetail from "./ProjectDetail";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = content.projects.find((p) => p.id === id);

  if (!project) notFound();

  return <ProjectDetail project={project} />;
}

export async function generateStaticParams() {
  return content.projects.map((p) => ({ id: p.id }));
}
