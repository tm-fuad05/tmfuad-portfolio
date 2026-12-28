"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import AdminSidebar from "./components/AdminSidebar";
import ManageBlogs from "./components/ManageBlogs";
import ManageProjects from "./components/ManageProjects";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"manage" | "projects">("manage");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-svh bg-black text-white flex flex-col md:flex-row relative">
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-5 py-4 bg-black/90 border-b border-[#222] backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded-full border border-[#333] text-white hover:border-white transition-colors cursor-pointer"
            aria-label="Open sidebar"
          >
            <Menu className="size-4" />
          </button>
          <span className="font-bricolage font-bold text-base text-white">
            Admin Panel
          </span>
        </div>
      </header>

      {/* Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {activeTab === "manage" ? <ManageBlogs /> : <ManageProjects />}
        </div>
      </main>
    </div>
  );
}
