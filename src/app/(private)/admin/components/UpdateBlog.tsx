/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import dynamic from "next/dynamic";
import Swal from "sweetalert2";
import { apiClient } from "@/lib/axios";
import { BlogItem } from "@/sections/blog/BlogCards";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Send, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import ImageUploader from "@/components/shared/ImageUploader";
import slugify from "slugify";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export default function UpdateBlogModal({
  selectedBlog,
  setSelectedBlog,
}: {
  selectedBlog: BlogItem | null;
  setSelectedBlog: (blog: BlogItem | null) => void;
}) {
  const queryClient = useQueryClient();
  const formRef = useRef<HTMLFormElement | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(
    selectedBlog?.image || null,
  );
  const [descriptionBangla, setDescriptionBangla] = useState<string>(
    selectedBlog?.descriptionBangla || "",
  );
  const [descriptionEnglish, setDescriptionEnglish] = useState<string>(
    selectedBlog?.descriptionEnglish || "",
  );
  const [isUploading, setIsUploading] = useState<boolean>(false);

  useEffect(() => {
    setImageUrl(selectedBlog?.image || null);
    setDescriptionBangla(selectedBlog?.descriptionBangla || "");
    setDescriptionEnglish(selectedBlog?.descriptionEnglish || "");
  }, [selectedBlog]);

  const patchMutation = useMutation({
    mutationFn: async (updatedBlog: BlogItem) => {
      const res = await apiClient.patch("/api/blogs", updatedBlog);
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
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      setSelectedBlog(null);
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
    const titleB = formData.get("titleB") as string;
    const titleE = formData.get("titleE") as string;

    const updatedBlog: BlogItem = {
      _id: selectedBlog?._id,
      titleE,
      titleB,
      ...(titleE && {
        slug: slugify(titleE, {
          lower: true,
          strict: true,
          trim: true,
        }),
      }),
      image: imageUrl!,
      descriptionBangla,
      descriptionEnglish,
    };

    patchMutation.mutate(updatedBlog);
  };

  if (!selectedBlog) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm text-left"
      onClick={() => setSelectedBlog(null)}
    >
      {/* Modal Card */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-[#0b0b0b] border border-[#333] rounded-[28px] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#222]">
          <h2 className="font-bricolage font-extrabold text-2xl tracking-[-0.02em] text-white">
            Update Blog
          </h2>
          <button
            type="button"
            onClick={() => setSelectedBlog(null)}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white text-black grid place-items-center hover:opacity-80 transition-opacity cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div
          data-lenis-prevent
          className="p-6 overflow-y-auto space-y-5 [scrollbar-width:thin]"
        >
          <form ref={formRef} action={formAction} className="space-y-5">
            {/* English Title */}
            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Title (English)
              </label>
              <input
                type="text"
                name="titleE"
                defaultValue={selectedBlog?.titleE}
                required
                placeholder="Enter English blog title..."
                className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm transition-colors"
              />
            </div>

            {/* Bangla Title */}
            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Title (Bangla)
              </label>
              <input
                type="text"
                name="titleB"
                defaultValue={selectedBlog?.titleB}
                required
                placeholder="ব্লগের বাংলা শিরোনাম লিখুন..."
                className="w-full px-4 py-3 bg-black border border-[#333] rounded-xl text-white placeholder:text-[#666] focus:outline-none focus:border-white text-sm font-hind transition-colors"
              />
            </div>

            {/* Image File Input & Preview (Cloudinary) */}
            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Featured Cover Image
              </label>
              <ImageUploader
                isUploading={isUploading}
                setIsUploading={setIsUploading}
                defaultImage={imageUrl}
                onImageUploaded={(url) => setImageUrl(url)}
                onImageRemoved={() => setImageUrl(null)}
              />
            </div>

            {/* Bangla Description */}
            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Blog Content (Bangla)
              </label>
              <div
                data-color-mode="dark"
                className="rounded-xl overflow-hidden border border-[#333] font-hind"
              >
                <MDEditor
                  value={descriptionBangla}
                  onChange={(val) => setDescriptionBangla(val || "")}
                  height={260}
                  preview="edit"
                  textareaProps={{
                    placeholder: "বাংলা কনটেন্ট লিখুন (Markdown supported)...",
                  }}
                />
              </div>
            </div>

            {/* English Description */}
            <div>
              <label className="block text-xs uppercase tracking-[0.1em] text-[#999] mb-2">
                Blog Content (English)
              </label>
              <div
                data-color-mode="dark"
                className="rounded-xl overflow-hidden border border-[#333]"
              >
                <MDEditor
                  value={descriptionEnglish}
                  onChange={(val) => setDescriptionEnglish(val || "")}
                  height={260}
                  preview="edit"
                  textareaProps={{
                    placeholder:
                      "Write English blog content (Markdown supported)...",
                  }}
                />
              </div>
            </div>

            {/* Submit & Cancel Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#222]">
              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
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
