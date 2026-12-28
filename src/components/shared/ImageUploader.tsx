/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useRef, useState, useEffect } from "react";
import { Loader2, Upload, X } from "lucide-react";
import Swal from "sweetalert2";

interface ImageUploaderProps {
  isUploading: boolean;
  setIsUploading: (value: boolean) => void;
  onImageUploaded: (url: string) => void;
  onImageRemoved?: () => void;
  defaultImage?: string | null;
  folder?: "blogs" | "projects";
}

export default function ImageUploader({
  isUploading,
  setIsUploading,
  onImageUploaded,
  onImageRemoved,
  defaultImage = null,
  folder = "blogs",
}: ImageUploaderProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(defaultImage);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setImageUrl(defaultImage);
  }, [defaultImage]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Image size crosses 5 MB",
        background: "#0b0b0b",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 1500,
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Upload failed");
      }

      setImageUrl(data.url);
      onImageUploaded(data.url);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Upload Failed",
        text: errorMessage,
        background: "#0b0b0b",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 1500,
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleRemove = () => {
    setImageUrl(null);
    if (onImageRemoved) {
      onImageRemoved();
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {imageUrl ? (
        <div className="relative w-full max-w-md h-52 rounded-2xl overflow-hidden border border-[#333]">
          <img
            src={imageUrl}
            alt="Uploaded Preview"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={handleRemove}
            aria-label="Remove Image"
            title="Remove Image"
            className="absolute top-3 right-3 p-1.5 bg-black/80 border border-[#555] hover:bg-white hover:text-black text-white rounded-full backdrop-blur-sm transition-colors cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <div
          onClick={() => !isUploading && fileInputRef.current?.click()}
          className={`flex flex-col items-center justify-center w-full h-44 border border-dashed border-[#444] hover:border-white rounded-2xl cursor-pointer bg-black hover:bg-white/[0.02] transition-colors group ${
            isUploading ? "pointer-events-none opacity-60" : ""
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center justify-center py-6 text-[#ccc]">
              <Loader2 className="size-6 animate-spin text-white mb-2" />
              <p className="text-sm font-medium">Uploading image...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-[#999] group-hover:text-white transition-colors">
              <div className="p-3 rounded-full bg-white/10 mb-3 text-white">
                <Upload className="size-5" />
              </div>
              <p className="mb-1 text-sm font-medium">
                <span className="text-white underline underline-offset-4">
                  Click to select image
                </span>{" "}
                or drag and drop
              </p>
              <p className="text-xs text-[#666]">PNG, JPG, WEBP (Max 5MB)</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
