"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Save, Plus, X } from "lucide-react";

interface SkillsData {
  frontend: string[];
  backend: string[];
  languages: string[];
  tools: string[];
}

const categories: { key: keyof SkillsData; label: string; color: string }[] = [
  { key: "frontend", label: "Frontend", color: "text-blue-400" },
  { key: "backend", label: "Backend", color: "text-green-400" },
  { key: "languages", label: "Languages", color: "text-orange-400" },
  { key: "tools", label: "Tools & Platforms", color: "text-cyan-400" },
];

export default function AdminSkills() {
  const [data, setData] = useState<SkillsData>({
    frontend: [],
    backend: [],
    languages: [],
    tools: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content?section=skills")
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/content?section=skills", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) toast.success("Skills updated!");
      else toast.error("Failed to save");
    } catch {
      toast.error("Failed to save");
    }
  };

  const addSkill = (category: keyof SkillsData) => {
    setData({ ...data, [category]: [...data[category], ""] });
  };

  const removeSkill = (category: keyof SkillsData, index: number) => {
    setData({
      ...data,
      [category]: data[category].filter((_, i) => i !== index),
    });
  };

  const updateSkill = (category: keyof SkillsData, index: number, value: string) => {
    const updated = [...data[category]];
    updated[index] = value;
    setData({ ...data, [category]: updated });
  };

  if (loading) return <div className="text-muted">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Skills</h1>
          <p className="text-muted mt-1">Manage your skill categories</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="max-w-2xl space-y-8">
        {categories.map((cat) => (
          <div key={cat.key} className="p-6 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-semibold text-lg ${cat.color}`}>
                {cat.label}
              </h3>
              <button
                onClick={() => addSkill(cat.key)}
                className="flex items-center gap-1 text-sm text-primary hover:text-primary-light transition-colors"
              >
                <Plus size={16} />
                Add Skill
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {data[cat.key].map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1 bg-secondary border border-border rounded-lg overflow-hidden"
                >
                  <input
                    type="text"
                    value={skill}
                    onChange={(e) => updateSkill(cat.key, i, e.target.value)}
                    className="px-3 py-1.5 bg-transparent focus:outline-none text-sm w-32"
                    placeholder="Skill name"
                  />
                  <button
                    onClick={() => removeSkill(cat.key, i)}
                    className="p-1.5 text-danger hover:bg-danger/10 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
