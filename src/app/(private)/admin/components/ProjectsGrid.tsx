/* eslint-disable @next/next/no-img-element */
"use client";

import Swal from "sweetalert2";
import { ProjectItem } from "@/types/project";
import useProjects from "@/hooks/useProjects";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/axios";
import UpdateProjectModal from "./UpdateProjectModal";
import {
  ChevronLeft,
  ChevronRight,
  Edit,
  ExternalLink,
  Loader2,
  Trash2,
} from "lucide-react";

const ITEMS_PER_PAGE = 6;

export default function ProjectsGrid() {
  const queryClient = useQueryClient();
  const { isPending, projects } = useProjects();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [currentPage, setCurrentPage] = useState(1);

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!id) return;
      const res = await apiClient.delete("/api/projects", { data: { id } });
      return res.data;
    },
    onSuccess: (data) => {
      if (data.success) {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Successfully deleted",
          background: "#0b0b0b",
          color: "#ffffff",
          showConfirmButton: false,
          timer: 1300,
        });
      }
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
    onError: (error) => {
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Error",
        text: error.message,
        background: "#0b0b0b",
        color: "#ffffff",
      });
    },
  });

  const handleDeleteProject = (id: string) => {
    Swal.fire({
      title: "Delete this project?",
      text: "This action cannot be undone.",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#262626",
      background: "#0b0b0b",
      color: "#ffffff",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  if (isPending) {
    return (
      <div className="bg-[#0b0b0b] border border-[#333] rounded-[28px] py-20 flex items-center justify-center gap-2.5 text-sm text-[#999]">
        <Loader2 className="size-4 animate-spin text-white" />
        <span>Loading projects...</span>
      </div>
    );
  }

  const totalProjects = projects?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalProjects / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProjects =
    projects?.slice(startIndex, startIndex + ITEMS_PER_PAGE) ?? [];

  if (!totalProjects) {
    return (
      <div className="bg-[#0b0b0b] border border-[#333] rounded-[28px] py-20 px-6 text-center text-sm text-[#777]">
        No projects yet.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {paginatedProjects.map((project) => (
          <article
            key={project._id ?? project.displayOrder}
            className="flex flex-col bg-[#0b0b0b] border border-[#333] rounded-[24px] p-3.5 min-w-0 hover:-translate-y-1 transition-transform duration-250"
          >
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-[16px] overflow-hidden bg-[#151515]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full aspect-video object-cover hover:opacity-85 transition-opacity"
              />
            </a>

            <div className="px-1.5 pt-4 pb-4 flex-1">
              <h3 className="font-bricolage font-bold text-lg text-white leading-snug line-clamp-1">
                {project.title}
              </h3>
              <p className="text-xs text-[#777] mt-1">{project.date}</p>
            </div>

            <div className="flex items-center justify-between pt-3 px-1.5 mt-auto border-t border-[#222]">
              <span className="text-xs font-mono text-[#666]">
                Order: {project.displayOrder}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Live Site"
                  aria-label={`Live ${project.title}`}
                  className="p-2 rounded-full border border-[#333] text-[#ccc] hover:bg-white hover:text-black hover:border-white transition-colors"
                >
                  <ExternalLink className="size-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  title="Edit"
                  aria-label={`Edit ${project.title}`}
                  className="p-2 rounded-full border border-[#333] text-[#ccc] hover:bg-white hover:text-black hover:border-white transition-colors cursor-pointer"
                >
                  <Edit className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!project._id) return;
                    handleDeleteProject(project._id);
                  }}
                  title="Delete"
                  aria-label={`Delete ${project.title}`}
                  className="p-2 rounded-full border border-[#333] text-[#ccc] hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            aria-label="Previous page"
            className="p-2.5 rounded-full border border-[#333] text-white hover:border-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`min-w-[38px] h-[38px] rounded-full text-sm transition-colors cursor-pointer ${
                safePage === page
                  ? "bg-white text-black font-semibold border border-white"
                  : "border border-[#333] text-[#aaa] hover:border-white hover:text-white"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            aria-label="Next page"
            className="p-2.5 rounded-full border border-[#333] text-white hover:border-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}

      {/* Modal For update project */}
      <UpdateProjectModal
        key={selectedProject?._id}
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
      />
    </div>
  );
}
