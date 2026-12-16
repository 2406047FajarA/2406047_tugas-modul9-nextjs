import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/60 mt-12 md:mt-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-slate-400">
        <p className="text-center sm:text-left">
          Pembuat Web ini:{" "}
          <span className="text-slate-100 font-semibold">Fajar Alamsyah</span>{" "}
          <span className="text-slate-300">(NIM 2406047)</span>{" "}
          <span className="block sm:inline text-slate-400">
            <span className="hidden sm:inline"> — </span>
            Institut Teknologi Garut
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Teknik Informatika 24</span>
          </span>
        </p>
        <p className="text-slate-500">
          <Link href="/" className="hover:text-emerald-300 transition-colors">
            Nusantara.explore
          </Link>
        </p>
      </div>
    </footer>
  );
}
