import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PetaDestinasi } from "@/components/PetaDestinasi";

export const metadata: Metadata = {
  title: "Peta Destinasi | Nusantara.explore",
  description: "Peta persebaran destinasi wisata dan kuliner lokal Nusantara.",
};

export default function PetaPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-emerald-500/30">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#10b981" />

      <SiteHeader
        right={
          <Button
            nativeButton={false}
            render={<Link href="/" />}
            variant="outline"
            size="sm"
            className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
          >
            <span className="hidden sm:inline">Kembali ke </span>Beranda
          </Button>
        }
      />

      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 py-10 md:py-16 space-y-8">
        <div className="space-y-4 max-w-2xl">
          <Badge
            variant="outline"
            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 px-3 py-1"
          >
            Peta Destinasi
          </Badge>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Peta Persebaran Destinasi
          </h1>
          <p className="text-slate-400 leading-relaxed">
            Pilih destinasi di daftar untuk melihat titik lokasinya di peta.
            Koordinat adalah perkiraan lokasi.
          </p>
        </div>

        <PetaDestinasi />
      </main>

      <SiteFooter />
    </div>
  );
}
