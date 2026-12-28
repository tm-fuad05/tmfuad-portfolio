"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { VerifyAdminPassword } from "@/app/actions/adminVerification";

export default function AdminVerification() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | undefined>("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Please enter your security key.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await VerifyAdminPassword(password);

      if (res.success) {
        router.replace("/admin");
        router.refresh();
      } else {
        setError(res?.error);
        setIsLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <main className="relative min-h-svh bg-black text-white flex flex-col items-center justify-center px-5 overflow-hidden">
      {/* Subtle Grid (matches Hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black_30%,transparent_90%)]"
      />

      <div className="relative z-10 w-full max-w-[400px] bg-[#0b0b0b] border border-[#333] rounded-[28px] p-8 sm:p-10">
        <h1 className="font-bricolage font-extrabold text-3xl tracking-[-0.03em] text-white">
          Admin Portal
        </h1>
        <p className="text-sm text-[#999] mt-2 mb-8">
          Enter your security key to continue.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <div className="relative flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Security key"
                aria-label="Security key"
                autoComplete="current-password"
                disabled={isLoading}
                className="w-full bg-transparent border-0 border-b border-[#555] text-white placeholder:text-[#777] pr-9 py-3 text-[15px] outline-none focus:border-white transition-colors disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-0 p-1 text-[#777] hover:text-white transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-400 mt-2.5">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full group border border-white bg-white text-black rounded-full py-3 px-6 text-[15px] font-semibold hover:bg-black hover:text-white transition-colors duration-250 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <span>Authorize Access</span>
                <ArrowRight
                  className="size-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        </form>
      </div>

      <Link
        href="/"
        className="relative z-10 mt-6 text-xs text-[#777] hover:text-white transition-colors"
      >
        ← Back to home
      </Link>
    </main>
  );
}
