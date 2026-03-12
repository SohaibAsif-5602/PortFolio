"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Save, Plus, X } from "lucide-react";

interface AboutData {
  description: string;
  highlights: string[];
}

export default function AdminAbout() {
  const [data, setData] = useState<AboutData>({
    description: "",
    highlights: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content?section=about")
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/content?section=about", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) toast.success("About section updated!");
      else toast.error("Failed to save");
    } catch {
      toast.error("Failed to save");
    }
  };

  const addHighlight = () => {
    setData({ ...data, highlights: [...data.highlights, ""] });
  };

  const removeHighlight = (index: number) => {
    setData({
      ...data,
      highlights: data.highlights.filter((_, i) => i !== index),
    });
  };

  const updateHighlight = (index: number, value: string) => {
    const updated = [...data.highlights];
    updated[index] = value;
    setData({ ...data, highlights: updated });
  };

  if (loading) return <div className="text-muted">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">About Section</h1>
          <p className="text-muted mt-1">Edit your about me content</p>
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
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows={5}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors resize-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium">Highlights</label>
            <button
              onClick={addHighlight}
              className="flex items-center gap-1 text-sm text-primary hover:text-primary-light transition-colors"
            >
              <Plus size={16} />
              Add
            </button>
          </div>
          <div className="space-y-3">
            {data.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={h}
                  onChange={(e) => updateHighlight(i, e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
                />
                <button
                  onClick={() => removeHighlight(i)}
                  className="p-2.5 rounded-lg text-danger hover:bg-danger/10 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
