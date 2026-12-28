import Link from "next/link";
import { FileText, FolderKanban, ArrowLeft, X } from "lucide-react";
import Logout from "./Logout";

interface AdminSidebarProps {
  activeTab: "manage" | "projects";
  setActiveTab: (tab: "manage" | "projects") => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  isOpen = false,
  onClose,
}: AdminSidebarProps) {
  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-svh w-64 bg-[#0b0b0b] border-r border-[#222] p-6 flex flex-col justify-between shrink-0 z-50 transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Top Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#222] mb-6">
            <div>
              <h2 className="font-bricolage font-extrabold text-xl tracking-[-0.02em] text-white leading-tight">
                Admin Panel
              </h2>
              <span className="text-xs text-[#777] block mt-0.5">
                TM Fuad Portfolio
              </span>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="md:hidden p-1.5 rounded-full border border-[#333] text-[#aaa] hover:text-white hover:border-white transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab("manage");
                if (onClose) onClose();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-sm transition-colors cursor-pointer ${
                activeTab === "manage"
                  ? "bg-white text-black font-semibold"
                  : "text-[#999] hover:text-white hover:bg-white/5"
              }`}
            >
              <FileText className="size-4" />
              <span>Manage Blogs</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("projects");
                if (onClose) onClose();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-sm transition-colors cursor-pointer ${
                activeTab === "projects"
                  ? "bg-white text-black font-semibold"
                  : "text-[#999] hover:text-white hover:bg-white/5"
              }`}
            >
              <FolderKanban className="size-4" />
              <span>Manage Projects</span>
            </button>
          </nav>
        </div>

        <div className="pt-5 border-t border-[#222] space-y-3">
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs text-[#777] hover:text-white transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to home</span>
          </Link>
          <Logout />
        </div>
      </aside>
    </>
  );
}
