import Link from "next/link";
import { Compass } from "lucide-react";
import type { ReactNode } from "react";

export function SiteHeader({ right }: { right?: ReactNode }) {
  return (
    <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-lg tracking-tight hover:text-emerald-300 transition-colors"
        >
          <Compass className="w-5 h-5 text-emerald-400" />
          <span>
            Nusantara<span className="text-emerald-400">.explore</span>
          </span>
        </Link>
        {right}
      </div>
    </header>
  );
}
