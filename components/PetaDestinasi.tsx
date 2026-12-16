"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { destinations, mapEmbedUrl } from "@/lib/destinations";
import { MapPin, ExternalLink } from "lucide-react";

export function PetaDestinasi() {
  const [activeSlug, setActiveSlug] = useState(destinations[0].slug);
  const active = destinations.find((item) => item.slug === activeSlug) ?? destinations[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 md:gap-6 items-start">
      <div className="space-y-3">
        <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          <iframe
            key={active.slug}
            title={`Peta lokasi ${active.title}`}
            src={mapEmbedUrl(active.lat, active.lng)}
            className="w-full h-[300px] sm:h-[420px] border-0"
            loading="lazy"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            Titik aktif: <span className="text-slate-200">{active.title}</span> — {active.location}
          </span>
          <a
            href={`https://www.openstreetmap.org/?mlat=${active.lat}&mlon=${active.lng}#map=13/${active.lat}/${active.lng}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
          >
            Buka di OpenStreetMap
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <Card className="bg-slate-900/70 border-slate-800 text-slate-100">
        <CardHeader>
          <CardTitle className="text-base">Persebaran Destinasi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {destinations.map((item) => {
            const selected = item.slug === active.slug;
            return (
              <div key={item.slug} className="flex items-start gap-2">
                <Button
                  size="sm"
                  variant={selected ? "default" : "ghost"}
                  aria-pressed={selected}
                  onClick={() => setActiveSlug(item.slug)}
                  className={
                    selected
                      ? "flex-1 justify-start bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold"
                      : "flex-1 justify-start text-slate-300 hover:bg-slate-800 hover:text-slate-100"
                  }
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.title}</span>
                </Button>
                <Link
                  href={`/katalog/${item.slug}`}
                  className="text-xs text-emerald-400 hover:text-emerald-300 self-center whitespace-nowrap"
                >
                  Detail
                </Link>
              </div>
            );
          })}
          <div className="flex flex-wrap gap-1.5 pt-2">
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs">
              Wisata Alam
            </Badge>
            <Badge variant="outline" className="border-slate-700 text-slate-300 text-xs">
              Kuliner
            </Badge>
            <span className="text-xs text-slate-500 self-center">
              {destinations.length} titik
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
