"use client";
import { Logo } from "@/data/techStackData";

interface TabsProps {
  logos: Logo[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "ODM & ORM",
  "Authentication",
  "State & Validation",
  "Tools",
];

export default function Tabs({ activeTab, setActiveTab }: TabsProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-7">
      {categories.map((cat) => {
        const isSelected = activeTab === cat;
        return (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`rounded-full px-[18px] py-2 text-sm font-semibold border border-white transition-all duration-250 cursor-pointer ${
              isSelected
                ? "bg-white text-black"
                : "bg-transparent text-white hover:bg-white hover:text-black hover:-translate-y-0.5"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
