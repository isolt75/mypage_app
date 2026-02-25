"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} Kim Junho. All rights reserved.
        </p>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-400 transition-colors group"
          aria-label="상단으로 이동"
        >
          <ArrowUp
            size={16}
            className="transition-transform group-hover:-translate-y-0.5"
          />
          Back to top
        </button>
      </div>
    </footer>
  );
}
