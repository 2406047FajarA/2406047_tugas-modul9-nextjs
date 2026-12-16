import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  categoryLabels,
  destinations,
  getDestination,
  mapEmbedUrl,
} from "@/lib/destinations";
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react";

export function generateStaticParams() {
  return destinations.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getDestination(slug);
  if (!item) return { title: "Destinasi tidak ditemukan | Nusantara.explore" };
  return {
    title: `${item.title} | Nusantara.explore`,
    description: item.desc,
  };
}

export default async function DetailDestinasiPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getDestination(slug);
  if (!item) notFound();

  const IconComponent = item.icon;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-emerald-500/30">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#10b981" />

      <SiteHeader
        right={
          <Button
            nativeButton={false}
            render={<Link href="/katalog" />}
            variant="outline"
            size="sm"
            className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
          >
            <ArrowLeft className="w-4 h-4 sm:mr-1" />
            <span className="hidden sm:inline">Kembali ke Katalog</span>
            <span className="sm:hidden">Katalog</span>
          </Button>
        }
      />

      <main className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 py-10 md:py-16 space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 px-3 py-1"
            >
              {categoryLabels[item.category]}
            </Badge>
            {item.tags
              .filter((tag) => tag !== categoryLabels[item.category])
              .map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="border-slate-700 text-slate-300 text-xs"
                >
                  {tag}
                </Badge>
              ))}
          </div>

          <div className="flex items-start gap-3">
            <div className="w-11 h-11 shrink-0 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <IconComponent className="w-5 h-5 text-emerald-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
              {item.title}
            </h1>
          </div>

          <p className="flex items-center gap-1.5 text-sm text-slate-400">
            <MapPin className="w-4 h-4 text-emerald-400" />
            {item.location}
          </p>

          <p className="text-slate-300 leading-relaxed">{item.desc}</p>
        </div>

        <Card className="bg-slate-900/70 border-slate-800 text-slate-100">
          <CardHeader>
            <CardTitle className="text-base">Detail Lokasi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
              <iframe
                title={`Peta lokasi ${item.title}`}
                src={mapEmbedUrl(item.lat, item.lng, 0.02)}
                className="w-full h-[260px] sm:h-[340px] border-0"
                loading="lazy"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <p className="text-slate-400">
                Koordinat:{" "}
                <span className="text-slate-200">
                  {item.lat}, {item.lng}
                </span>
              </p>
              <p className="text-slate-400">
                Kategori:{" "}
                <span className="text-slate-200">{categoryLabels[item.category]}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                nativeButton={false}
                render={
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lng}#map=14/${item.lat}/${item.lng}`}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
                size="sm"
                variant="outline"
                className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
              >
                Buka di OpenStreetMap
                <ExternalLink className="w-4 h-4" />
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/peta" />}
                size="sm"
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold"
              >
                <MapPin className="w-4 h-4" />
                Lihat di Peta Destinasi
              </Button>
            </div>
          </CardContent>
        </Card>

        <div>
          <Button
            nativeButton={false}
            render={<Link href="/katalog" />}
            variant="ghost"
            size="sm"
            className="text-emerald-400 hover:text-emerald-300 hover:bg-slate-800/60"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke daftar katalog
          </Button>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
