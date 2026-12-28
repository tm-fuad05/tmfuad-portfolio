"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import ProjectsGrid from "./ProjectsGrid";
import PostProjectModal from "./PostProjectModal";

export default function ManageProjects() {
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-bricolage font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-white leading-tight">
            Manage Projects
          </h1>
          <p className="text-sm text-[#999] mt-1.5">
            All published projects in your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsPostModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-white bg-white text-black hover:bg-black hover:text-white rounded-full text-sm font-semibold transition-colors duration-250 cursor-pointer"
        >
          <Plus className="size-4" />
          <span>Add Project</span>
        </button>
      </div>

      <ProjectsGrid />

      <PostProjectModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
      />
    </div>
  );
}
