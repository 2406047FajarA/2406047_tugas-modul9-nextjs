"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { categoryLabels, destinations, type Category } from "@/lib/destinations";
import { ExternalLink, MapPin } from "lucide-react";

type Filter = Category | "semua";

const filters: { value: Filter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "wisata", label: categoryLabels.wisata },
  { value: "kuliner", label: categoryLabels.kuliner },
];

export function CatalogList({ initialFilter = "semua" }: { initialFilter?: Filter }) {
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const items = filter === "semua" ? destinations : destinations.filter((d) => d.category === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Saring katalog">
        {filters.map((option) => (
          <Button
            key={option.value}
            size="sm"
            variant={filter === option.value ? "default" : "outline"}
            aria-pressed={filter === option.value}
            onClick={() => setFilter(option.value)}
            className={
              filter === option.value
                ? "bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold"
                : "border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
            }
          >
            {option.label}
          </Button>
        ))}
        <span className="text-xs text-slate-400 self-center sm:ml-auto">
          {items.length} destinasi
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
        {items.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <AnimatedCard key={item.slug} delay={idx * 0.05}>
              <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col justify-between transition-all duration-300 hover:border-emerald-500/50 hover:shadow-[0_14px_34px_-14px_rgba(16,185,129,0.4)]">
                <CardHeader>
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3">
                    <IconComponent className="w-5 h-5 text-emerald-400" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription className="text-slate-400 text-sm">
                    {item.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {item.location}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs"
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
                </CardContent>
                <CardFooter>
                  <Button
                    nativeButton={false}
                    render={<Link href={`/katalog/${item.slug}`} />}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-between text-emerald-400 hover:text-emerald-300 hover:bg-slate-800/60"
                  >
                    Lihat Detail Lokasi
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>
          );
        })}
      </div>

      {items.length === 0 && (
        <p className="text-slate-400 text-sm">Belum ada destinasi pada kategori ini.</p>
      )}
    </div>
  );
}
