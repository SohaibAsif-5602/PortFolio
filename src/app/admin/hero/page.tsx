"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Save } from "lucide-react";

interface HeroData {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  resumeUrl: string;
}

export default function AdminHero() {
  const [data, setData] = useState<HeroData>({
    name: "",
    title: "",
    subtitle: "",
    description: "",
    resumeUrl: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content?section=hero")
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/content?section=hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) toast.success("Hero section updated!");
      else toast.error("Failed to save");
    } catch {
      toast.error("Failed to save");
    }
  };

  if (loading) return <div className="text-muted">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Hero Section</h1>
          <p className="text-muted mt-1">Edit the main hero/landing section</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Title</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Subtitle</label>
          <input
            type="text"
            value={data.subtitle}
            onChange={(e) => setData({ ...data, subtitle: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors resize-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Resume URL</label>
          <input
            type="text"
            value={data.resumeUrl}
            onChange={(e) => setData({ ...data, resumeUrl: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
