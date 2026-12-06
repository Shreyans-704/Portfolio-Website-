import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Shreyans Jaiswal's portfolio.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0f0f11] text-white flex flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400 mb-4">
        404 — Not Found
      </p>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tighter mb-4">
        Page Not Found
      </h1>
      <p className="text-gray-400 text-base sm:text-lg max-w-md mb-10 font-light leading-relaxed">
        The page you are looking for does not exist or has been moved. Explore the portfolio sections below.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        <Link
          href="/"
          className="px-7 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/#projects"
          className="px-6 py-3 rounded-full border border-white/15 bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition-colors"
        >
          Projects
        </Link>
        <Link
          href="/#about"
          className="px-6 py-3 rounded-full border border-white/15 bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition-colors"
        >
          About
        </Link>
        <Link
          href="/#experience"
          className="px-6 py-3 rounded-full border border-white/15 bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition-colors"
        >
          Experience
        </Link>
        <Link
          href="/#contact"
          className="px-6 py-3 rounded-full border border-white/15 bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition-colors"
        >
          Contact
        </Link>
      </div>
    </main>
  );
}
