"use client";

import { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import {
  Save,
  Plus,
  X,
  FolderOpen,
  Upload,
  Image as ImageIcon,
  Film,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  startDate: string;
  endDate: string;
  liveUrl: string;
  githubUrl: string;
  thumbnail: string;
  video: string;
  images: string[];
}

export default function AdminProjects() {
  const [data, setData] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/content?section=projects")
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    try {
      const res = await fetch("/api/content?section=projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) toast.success("Projects updated!");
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
        title: "",
        description: "",
        highlights: [""],
        tags: [],
        startDate: "",
        endDate: "",
        liveUrl: "",
        githubUrl: "",
        thumbnail: "",
        video: "",
        images: [],
      },
    ]);
  };

  const removeItem = (id: string) => {
    setData(data.filter((d) => d.id !== id));
  };

  const moveItem = (index: number, direction: "up" | "down") => {
    const newData = [...data];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newData.length) return;
    [newData[index], newData[targetIndex]] = [newData[targetIndex], newData[index]];
    setData(newData);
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

  const updateTags = (id: string, value: string) => {
    setData(
      data.map((d) =>
        d.id === id
          ? { ...d, tags: value.split(",").map((t) => t.trim()).filter(Boolean) }
          : d
      )
    );
  };

  const uploadFile = async (
    projectId: string,
    file: File,
    field: "thumbnail" | "video" | "images"
  ) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("projectId", projectId);

    const toastId = toast.loading("Uploading...");
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Upload failed");
      }
      const { url } = await res.json();

      setData((prev) =>
        prev.map((d) => {
          if (d.id !== projectId) return d;
          if (field === "images") return { ...d, images: [...d.images, url] };
          return { ...d, [field]: url };
        })
      );
      toast.success("Uploaded!", { id: toastId });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed", {
        id: toastId,
      });
    }
  };

  const removeImage = (projectId: string, index: number) => {
    setData(
      data.map((d) =>
        d.id === projectId
          ? { ...d, images: d.images.filter((_, i) => i !== index) }
          : d
      )
    );
  };

  if (loading) return <div className="text-muted">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted mt-1">Manage your project showcase</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={addItem}
            className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg hover:bg-card transition-colors"
          >
            <Plus size={18} />
            Add Project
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
        {data.map((project, index) => (
          <div
            key={project.id}
            className="p-6 rounded-xl bg-card border border-border relative"
          >
            <div className="absolute top-4 right-4 flex items-center gap-1">
              <button
                onClick={() => moveItem(index, "up")}
                disabled={index === 0}
                className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                title="Move up"
              >
                <ArrowUp size={16} />
              </button>
              <button
                onClick={() => moveItem(index, "down")}
                disabled={index === data.length - 1}
                className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                title="Move down"
              >
                <ArrowDown size={16} />
              </button>
              <button
                onClick={() => removeItem(project.id)}
                className="p-1.5 rounded-lg text-danger hover:bg-danger/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <FolderOpen className="text-primary" size={20} />
              <span className="text-xs text-muted bg-secondary px-2 py-0.5 rounded-md">#{index + 1}</span>
              <span className="font-medium">
                {project.title || "New Project"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="col-span-2">
                <label className="block text-sm text-muted mb-1">Title</label>
                <input
                  type="text"
                  value={project.title}
                  onChange={(e) => updateField(project.id, "title", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm text-muted mb-1">Description</label>
                <textarea
                  value={project.description}
                  onChange={(e) =>
                    updateField(project.id, "description", e.target.value)
                  }
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">Start Date</label>
                <input
                  type="text"
                  value={project.startDate}
                  onChange={(e) =>
                    updateField(project.id, "startDate", e.target.value)
                  }
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">End Date</label>
                <input
                  type="text"
                  value={project.endDate}
                  onChange={(e) =>
                    updateField(project.id, "endDate", e.target.value)
                  }
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">Live URL</label>
                <input
                  type="text"
                  value={project.liveUrl}
                  onChange={(e) =>
                    updateField(project.id, "liveUrl", e.target.value)
                  }
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={project.githubUrl}
                  onChange={(e) =>
                    updateField(project.id, "githubUrl", e.target.value)
                  }
                  placeholder="https://github.com/..."
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm text-muted mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={project.tags.join(", ")}
                  onChange={(e) => updateTags(project.id, e.target.value)}
                  placeholder="React, Node.js, MongoDB"
                  className="w-full px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Highlights */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-muted">Highlights</label>
                <button
                  onClick={() => addHighlight(project.id)}
                  className="flex items-center gap-1 text-xs text-primary hover:text-primary-light transition-colors"
                >
                  <Plus size={14} />
                  Add
                </button>
              </div>
              <div className="space-y-2">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={h}
                      onChange={(e) =>
                        updateHighlight(project.id, i, e.target.value)
                      }
                      className="flex-1 px-3 py-2 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-sm"
                    />
                    <button
                      onClick={() => removeHighlight(project.id, i)}
                      className="p-2 rounded-lg text-danger hover:bg-danger/10 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Media Uploads */}
            <div className="mt-6 pt-6 border-t border-border space-y-5">
              {/* Thumbnail */}
              <div>
                <label className="flex items-center gap-2 text-sm text-muted mb-2">
                  <ImageIcon size={14} />
                  Thumbnail Image
                </label>
                <div className="flex items-center gap-3">
                  {project.thumbnail ? (
                    <div className="relative w-32 h-20 rounded-lg overflow-hidden border border-border">
                      <img
                        src={project.thumbnail}
                        alt="Thumbnail"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() =>
                          setData(
                            data.map((d) =>
                              d.id === project.id
                                ? { ...d, thumbnail: "" }
                                : d
                            )
                          )
                        }
                        className="absolute top-1 right-1 p-0.5 rounded bg-black/60 text-white hover:bg-danger transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors">
                      <Upload size={16} className="text-muted" />
                      <span className="text-sm text-muted">Upload Thumbnail</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) uploadFile(project.id, file, "thumbnail");
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Video */}
              <div>
                <label className="flex items-center gap-2 text-sm text-muted mb-2">
                  <Film size={14} />
                  Hover Video
                </label>
                <div className="flex items-center gap-3">
                  {project.video ? (
                    <div className="relative">
                      <video
                        src={project.video}
                        className="w-32 h-20 rounded-lg object-cover border border-border"
                        muted
                      />
                      <button
                        onClick={() =>
                          setData(
                            data.map((d) =>
                              d.id === project.id ? { ...d, video: "" } : d
                            )
                          )
                        }
                        className="absolute top-1 right-1 p-0.5 rounded bg-black/60 text-white hover:bg-danger transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors">
                      <Upload size={16} className="text-muted" />
                      <span className="text-sm text-muted">Upload Video</span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) uploadFile(project.id, file, "video");
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Gallery Images */}
              <div>
                <label className="flex items-center gap-2 text-sm text-muted mb-2">
                  <ImageIcon size={14} />
                  Gallery Images
                </label>
                <div className="flex flex-wrap gap-3">
                  {project.images?.map((img, i) => (
                    <div
                      key={i}
                      className="relative w-24 h-16 rounded-lg overflow-hidden border border-border"
                    >
                      <img
                        src={img}
                        alt={`Gallery ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => removeImage(project.id, i)}
                        className="absolute top-0.5 right-0.5 p-0.5 rounded bg-black/60 text-white hover:bg-danger transition-colors"
                      >
                        <X size={10} />
                      </button>
                    </div>
                  ))}
                  <label className="flex items-center justify-center w-24 h-16 rounded-lg border border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors">
                    <Plus size={20} className="text-muted" />
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files) {
                          Array.from(files).forEach((file) =>
                            uploadFile(project.id, file, "images")
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-muted text-center py-8">
            No projects yet. Click &ldquo;Add Project&rdquo; to start.
          </p>
        )}
      </div>
    </div>
  );
}
