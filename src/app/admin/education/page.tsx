"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Save, Plus, X, GraduationCap } from "lucide-react";

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
}

export default function AdminEducation() {
  const [data, setData] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content?section=education")
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/content?section=education", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) toast.success("Education updated!");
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
        institution: "",
        degree: "",
        location: "",
        startDate: "",
        endDate: "",
      },
    ]);
  };

  const removeItem = (id: string) => {
    setData(data.filter((d) => d.id !== id));
  };

  const updateItem = (id: string, field: keyof EducationItem, value: string) => {
    setData(data.map((d) => (d.id === id ? { ...d, [field]: value } : d)));
  };

  if (loading) return <div className="text-muted">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Education</h1>
          <p className="text-muted mt-1">Manage your education entries</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={addItem}
            className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg hover:bg-card transition-colors"
          >
            <Plus size={18} />
            Add Entry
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

      <div className="space-y-6 max-w-2xl">
        {data.map((edu) => (
          <div
            key={edu.id}
            className="p-6 rounded-xl bg-card border border-border relative"
          >
            <button
              onClick={() => removeItem(edu.id)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-danger hover:bg-danger/10 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="text-primary" size={20} />
              <span className="font-medium">Education Entry</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm text-muted mb-1">Institution</label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => updateItem(edu.id, "institution", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm text-muted mb-1">Degree</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateItem(edu.id, "degree", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">Location</label>
                <input
                  type="text"
                  value={edu.location}
                  onChange={(e) => updateItem(edu.id, "location", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-muted mb-1">Start</label>
                  <input
                    type="text"
                    value={edu.startDate}
                    onChange={(e) => updateItem(edu.id, "startDate", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-1">End</label>
                  <input
                    type="text"
                    value={edu.endDate}
                    onChange={(e) => updateItem(edu.id, "endDate", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-muted text-center py-8">
            No education entries. Click &ldquo;Add Entry&rdquo; to start.
          </p>
        )}
      </div>
    </div>
  );
}
