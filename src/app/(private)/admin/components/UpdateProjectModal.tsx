/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import dynamic from "next/dynamic";
import Swal from "sweetalert2";
import { apiClient } from "@/lib/axios";
import { ProjectItem } from "@/hooks/useProjects";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Send, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import ImageUploader from "@/components/shared/ImageUploader";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export default function UpdateProjectModal({
  selectedProject,
  setSelectedProject,
}: {
  selectedProject: ProjectItem | null;
  setSelectedProject: (project: ProjectItem | null) => void;
}) {
  const queryClient = useQueryClient();
  const formRef = useRef<HTMLFormElement | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(
    selectedProject?.image || null,
  );
  const [description, setDescription] = useState<string>(
    selectedProject?.description || "",
  );
  const [isUploading, setIsUploading] = useState<boolean>(false);

  useEffect(() => {
    setImageUrl(selectedProject?.image || null);
    setDescription(selectedProject?.description || "");
  }, [selectedProject]);

  const patchMutation = useMutation({
    mutationFn: async (updatedProject: ProjectItem) => {
      const res = await apiClient.patch("/api/projects", updatedProject);
      return res?.data;
    },
    onSuccess: (data) => {
      if (data?.success) {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Successfully updated",
          background: "#0b0b0b",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 1300,
        });
      } else {
        Swal.fire({
          position: "center",
          icon: "warning",
          title: "Nothing has changed",
          background: "#0b0b0b",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 1300,
        });
      }
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      setSelectedProject(null);
    },
    onError: (error) => {
      Swal.fire({
        position: "center",
        icon: "error",
        title: error.message || "Something went wrong",
        background: "#0b0b0b",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 1300,
      });
    },
  });

  const formAction = (formData: FormData) => {
    const rawTags = (formData.get("tags") as string) || "";
    const tags = rawTags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const updatedProject: ProjectItem = {
      _id: selectedProject?._id,
      displayOrder: Number(formData.get("displayOrder")) || 1,
      title: (formData.get("title") as string).trim(),
      image: imageUrl!,
      description,
      tags,
      date: (formData.get("date") as string).trim(),
      live: (formData.get("live") as string).trim(),
      githubClient: ((formData.get("githubClient") as string) || "").trim(),
      githubServer: ((formData.get("githubServer") as string) || "").trim(),
    };

    patchMutation.mutate(updatedProject);
  };

  if (!selectedProject) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm text-left"
      onClick={() => setSelectedProject(null)}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-[#0b0b0b] border border-[#333] rounded-[28px] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#222]">
          <h2 className="font-bricolage font-extrabold text-2xl tracking-[-0.02em] text-white">
            Update Project
          </h2>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white text-black grid place-items-center hover:opacity-80 transition-opacity cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div
          data-lenis-prevent
          className="p-6 overflow-y-auto space-y-5 [scrollbar-width:thin]"
        >
          <form ref={formRef} action={formAction} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                  Order
                </label>
                <input
                  type="number"
                  name="displayOrder"
                  min={1}
                  defaultValue={selectedProject.displayOrder}
                  required
                  className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  name="title"
                  defaultValue={selectedProject.title}
                  required
                  placeholder="e.g. FitRack"
                  className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Cover Image
              </label>
              <ImageUploader
                folder="projects"
                isUploading={isUploading}
                setIsUploading={setIsUploading}
                defaultImage={imageUrl}
                onImageUploaded={(url) => setImageUrl(url)}
                onImageRemoved={() => setImageUrl(null)}
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Description (Markdown)
              </label>
              <div
                data-color-mode="dark"
                className="rounded-xl overflow-hidden border border-[#333]"
              >
                <MDEditor
                  value={description}
                  onChange={(val) => setDescription(val || "")}
                  height={260}
                  preview="edit"
                  textareaProps={{
                    placeholder: "Write project description in Markdown...",
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                  Date
                </label>
                <input
                  type="text"
                  name="date"
                  defaultValue={selectedProject.date}
                  required
                  placeholder="e.g. 26-DEC-2026"
                  className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                  Live URL
                </label>
                <input
                  type="url"
                  name="live"
                  defaultValue={selectedProject.live}
                  required
                  placeholder="https://..."
                  className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Tags (comma separated)
              </label>
              <input
                type="text"
                name="tags"
                defaultValue={selectedProject.tags?.join(", ")}
                required
                placeholder="Next.js, TypeScript, Tailwind CSS"
                className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                  GitHub Client (optional)
                </label>
                <input
                  type="url"
                  name="githubClient"
                  defaultValue={selectedProject.githubClient}
                  placeholder="https://github.com/..."
                  className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                  GitHub Server (optional)
                </label>
                <input
                  type="url"
                  name="githubServer"
                  defaultValue={selectedProject.githubServer}
                  placeholder="https://github.com/..."
                  className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#222]">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-full border border-[#333] text-[#ccc] hover:border-white hover:text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={patchMutation.isPending || isUploading}
                className="inline-flex items-center gap-2 px-6 py-2.5 border border-white bg-white text-black hover:bg-black hover:text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-full text-sm font-semibold transition-colors duration-250 cursor-pointer"
              >
                {patchMutation.isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
