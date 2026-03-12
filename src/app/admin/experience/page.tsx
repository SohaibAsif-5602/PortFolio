"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Save, Plus, X, Briefcase } from "lucide-react";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export default function AdminExperience() {
  const [data, setData] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content?section=experience")
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/content?section=experience", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) toast.success("Experience updated!");
      else toast.error("Failed to save");
    } catch {
      toast.error("Failed to save");
    }
  };

  const addItem = () => {
    setData([
      ...data,
      {
        id: Date.now().toString(),
        company: "",
        role: "",
        startDate: "",
        endDate: "",
        highlights: [""],
      },
    ]);
  };

  const removeItem = (id: string) => {
    setData(data.filter((d) => d.id !== id));
  };

  const updateField = (id: string, field: string, value: string) => {
    setData(data.map((d) => (d.id === id ? { ...d, [field]: value } : d)));
  };

  const addHighlight = (id: string) => {
    setData(
      data.map((d) =>
        d.id === id ? { ...d, highlights: [...d.highlights, ""] } : d
      )
    );
  };

  const removeHighlight = (id: string, index: number) => {
    setData(
      data.map((d) =>
        d.id === id
          ? { ...d, highlights: d.highlights.filter((_, i) => i !== index) }
          : d
      )
    );
  };

  const updateHighlight = (id: string, index: number, value: string) => {
    setData(
      data.map((d) => {
        if (d.id !== id) return d;
        const updated = [...d.highlights];
        updated[index] = value;
        return { ...d, highlights: updated };
      })
    );
  };

  if (loading) return <div className="text-muted">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Experience</h1>
          <p className="text-muted mt-1">Manage your work experience</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={addItem}
            className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg hover:bg-card transition-colors"
          >
            <Plus size={18} />
            Add Position
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors"
          >
            <Save size={18} />
            Save
          </button>
        </div>
      </div>

      <div className="space-y-6 max-w-3xl">
        {data.map((exp) => (
          <div
            key={exp.id}
            className="p-6 rounded-xl bg-card border border-border relative"
          >
            <button
              onClick={() => removeItem(exp.id)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-danger hover:bg-danger/10 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="text-primary" size={20} />
              <span className="font-medium">Experience Entry</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-muted mb-1">Company</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateField(exp.id, "company", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">Role</label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => updateField(exp.id, "role", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">Start Date</label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) => updateField(exp.id, "startDate", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">End Date</label>
                <input
                  type="text"
                  value={exp.endDate}
                  onChange={(e) => updateField(exp.id, "endDate", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Highlights */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-muted">Highlights</label>
                <button
                  onClick={() => addHighlight(exp.id)}
                  className="flex items-center gap-1 text-xs text-primary hover:text-primary-light transition-colors"
                >
                  <Plus size={14} />
                  Add
                </button>
              </div>
              <div className="space-y-2">
                {exp.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={h}
                      onChange={(e) => updateHighlight(exp.id, i, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-sm"
                    />
                    <button
                      onClick={() => removeHighlight(exp.id, i)}
                      className="p-2 rounded-lg text-danger hover:bg-danger/10 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-muted text-center py-8">
            No experience entries. Click &ldquo;Add Position&rdquo; to start.
          </p>
        )}
      </div>
    </div>
  );
}
