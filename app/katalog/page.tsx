import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { CatalogList } from "@/components/CatalogList";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Katalog Wisata & Kuliner | Nusantara.explore",
  description:
    "Daftar destinasi wisata alam dan rekomendasi kuliner lokal Nusantara.",
};

type Filter = "semua" | "wisata" | "kuliner";

function toFilter(value: string | string[] | undefined): Filter {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "wisata" || raw === "kuliner" ? raw : "semua";
}

async function CatalogFromSearchParams({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const filter = toFilter((await searchParams).kategori);
  return <CatalogList initialFilter={filter} />;
}

export default function KatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-emerald-500/30">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#10b981" />

      <SiteHeader
        right={
          <div className="flex items-center gap-2">
            <Button
              nativeButton={false}
              render={<Link href="/peta" />}
              variant="outline"
              size="sm"
              className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            >
              <MapPin className="w-4 h-4 mr-2 text-emerald-400" />
              Peta
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/" />}
              variant="outline"
              size="sm"
              className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            >
              <span className="hidden sm:inline">Kembali ke </span>Beranda
            </Button>
          </div>
        }
      />

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 py-10 md:py-16 space-y-8 md:space-y-10">
        <div className="space-y-4 max-w-2xl">
          <Badge
            variant="outline"
            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 px-3 py-1"
          >
            Katalog Lengkap
          </Badge>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Daftar Wisata &amp; Rekomendasi Kuliner
          </h1>
          <p className="text-slate-400 leading-relaxed">
            Pilih kategori di bawah untuk melihat destinasi wisata alam atau
            rekomendasi kuliner lokal.
          </p>
        </div>

        <Suspense fallback={<p className="text-slate-400 text-sm">Memuat katalog…</p>}>
          <CatalogFromSearchParams searchParams={searchParams} />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
