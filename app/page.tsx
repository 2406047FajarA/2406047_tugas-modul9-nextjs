import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import {
  Compass,
  ExternalLink,
  MapPin,
  Utensils,
  Mountain,
  Camera,
} from "lucide-react";

const destinations = [
  {
    title: "Kawah Putih Ciwidey",
    desc: "Danau kawah vulkanik dengan air berwarna putih kehijauan yang memukau di dataran tinggi Bandung Selatan.",
    tags: ["Wisata Alam", "Bandung", "Fotografi"],
    icon: Mountain,
  },
  {
    title: "Kuliner Malam Jalan Braga",
    desc: "Eksplorasi kafe klasik bergaya kolonial hingga jajanan legendaris khas Sunda di jantung kota Bandung.",
    tags: ["Kuliner", "Heritage", "Hangout"],
    icon: Utensils,
  },
  {
    title: "Tebing Keraton Dago",
    desc: "Spot terbaik menikmati panorama lautan kabut pagi hari di atas hamparan hutan Taman Hutan Raya.",
    tags: ["Sunrise", "Trekking", "Alam"],
    icon: Camera,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-emerald-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#10b981" />

      {/* Navbar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <Compass className="w-5 h-5 text-emerald-400" />
            <span>
              Nusantara<span className="text-emerald-400">.explore</span>
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
          >
            <MapPin className="w-4 h-4 mr-2 text-emerald-400" />
            Peta Destinasi
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 py-12 md:py-20 space-y-14 md:space-y-20">
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <Badge
            variant="outline"
            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 px-3 py-1"
          >
            Katalog Wisata & Kuliner Lokal
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Jelajahi Pesona Alam & Cita Rasa Nusantara
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Temukan rekomendasi destinasi wisata alam tersembunyi dan kuliner
            autentik terbaik untuk rencana liburan akhir pekan Anda.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 pt-2">
            <Button
              nativeButton={false}
              render={<Link href="/katalog" />}
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold"
            >
              Jelajahi Katalog
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/katalog?kategori=kuliner" />}
              variant="outline"
              className="w-full sm:w-auto border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
            >
              Rekomendasi Kuliner
            </Button>
          </div>
        </section>

        {/* Grid Destinasi Unggulan */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100">
              Destinasi Populer
            </h2>
            <span className="hidden sm:inline text-xs text-slate-400">
              Arahkan kursor ke kartu untuk melihat animasi
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
            {destinations.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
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
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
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
                        render={<Link href="/katalog" />}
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
        </section>
      </main>
    </div>
  );
}