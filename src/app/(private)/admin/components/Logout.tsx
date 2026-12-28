/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { logout } from "@/app/actions/adminVerification";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function Logout() {
  const { replace, refresh } = useRouter();
  const handleLogout = async () => {
    try {
      await logout();
      await Swal.fire({
        position: "center",
        title: "Logged out",
        icon: "success",
        background: "#0b0b0b",
        color: "#ffffff",
        showConfirmButton: false,
        timer: 1300,
      });
      replace("/");
      refresh();
    } catch (error: any) {
      console.error(error.message);
      Swal.fire({
        title: "Something went wrong!",
        icon: "error",
        background: "#0b0b0b",
        color: "#ffffff",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-[#bbb] border border-[#333] hover:border-white hover:text-white transition-colors cursor-pointer"
    >
      <LogOut className="size-4" />
      <span>Logout</span>
    </button>
  );
}
