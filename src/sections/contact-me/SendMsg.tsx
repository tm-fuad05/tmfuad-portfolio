"use client";
import { Ref } from "react";
import { Status } from "./ContactMe";

export default function SendMsg({
  form,
  handleSubmit,
  status,
  loading,
}: {
  form: Ref<HTMLFormElement | null>;
  handleSubmit: (e: React.FormEvent) => void;
  status: Status;
  loading: boolean;
}) {
  return (
    <div>
      <h3 className="font-bricolage font-extrabold text-[30px] leading-tight text-white">
        Send a Message
      </h3>
      <p className="text-[#aaa] mt-1 mb-6">
        Fill out the form below and I’ll get back to you shortly.
      </p>

      <form ref={form} onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          aria-label="Your Name"
          required
          className="w-full bg-transparent border-0 border-b border-[#555] text-white placeholder:text-[#777] py-3.5 outline-none focus:border-white transition-colors"
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          aria-label="Email Address"
          required
          className="w-full bg-transparent border-0 border-b border-[#555] text-white placeholder:text-[#777] py-3.5 outline-none focus:border-white transition-colors"
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          aria-label="Subject"
          required
          className="w-full bg-transparent border-0 border-b border-[#555] text-white placeholder:text-[#777] py-3.5 outline-none focus:border-white transition-colors"
        />
        <textarea
          name="message"
          rows={4}
          placeholder="Message"
          aria-label="Message"
          required
          className="w-full bg-transparent border-0 border-b border-[#555] text-white placeholder:text-[#777] py-3.5 outline-none focus:border-white transition-colors resize-none"
        />

        {status.show && (
          <p
            className={`text-sm pt-2 ${
              status.success ? "text-white" : "text-red-400"
            }`}
          >
            {status.message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-block border border-white bg-white text-black rounded-full px-7 py-3 mt-6 text-[15px] font-semibold hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-250 cursor-pointer disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}
