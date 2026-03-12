"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Save, Upload, User, X } from "lucide-react";
import Image from "next/image";

interface HeroData {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  resumeUrl: string;
  profileImage: string;
}

export default function AdminHero() {
  const [data, setData] = useState<HeroData>({
    name: "",
    title: "",
    subtitle: "",
    description: "",
    resumeUrl: "",
    profileImage: "",
  });
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Only allow images
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", "hero");

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (res.ok && json.url) {
        setData((prev) => ({ ...prev, profileImage: json.url }));
        toast.success("Image uploaded!");
      } else {
        toast.error(json.error || "Upload failed");
      }
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemoveImage = () => {
    setData((prev) => ({ ...prev, profileImage: "" }));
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

        {/* Profile Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-3">Profile Image</label>
          <div className="flex items-start gap-6">
            {/* Preview */}
            <div className="relative flex-shrink-0">
              <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-border bg-card flex items-center justify-center">
                {data.profileImage ? (
                  <Image
                    src={data.profileImage}
                    alt="Profile"
                    width={112}
                    height={112}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <User size={40} className="text-muted opacity-40" />
                )}
              </div>
              {data.profileImage && (
                <button
                  onClick={handleRemoveImage}
                  className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                  title="Remove image"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Upload button */}
            <div className="flex-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="profile-image-input"
              />
              <label
                htmlFor="profile-image-input"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card text-sm font-medium cursor-pointer hover:border-primary hover:text-primary transition-colors ${uploading ? "opacity-50 pointer-events-none" : ""}`}
              >
                <Upload size={16} />
                {uploading ? "Uploading..." : "Upload Image"}
              </label>
              <p className="text-xs text-muted mt-2">Recommended: Square image, JPG / PNG / WEBP</p>
              {data.profileImage && (
                <p className="text-xs text-muted mt-1 break-all">{data.profileImage}</p>
              )}
            </div>
          </div>
        </div>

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
