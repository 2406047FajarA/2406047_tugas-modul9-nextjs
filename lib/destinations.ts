import type { LucideIcon } from "lucide-react";
import { Camera, Coffee, Mountain, Palmtree, Soup, Store, Utensils, Waves } from "lucide-react";

export type Category = "wisata" | "kuliner";

export type Destination = {
  slug: string;
  title: string;
  desc: string;
  category: Category;
  location: string;
  lat: number;
  lng: number;
  tags: string[];
  icon: LucideIcon;
};

/** Embed OpenStreetMap untuk satu titik destinasi (tanpa API key). */
export function mapEmbedUrl(lat: number, lng: number, zoomPad = 0.04) {
  const bbox = [lng - zoomPad, lat - zoomPad / 2, lng + zoomPad, lat + zoomPad / 2]
    .map((n) => n.toFixed(5))
    .join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
}

export function getDestination(slug: string) {
  return destinations.find((item) => item.slug === slug);
}

export const destinations: Destination[] = [
  {
    slug: "kawah-putih-ciwidey",
    title: "Kawah Putih Ciwidey",
    desc: "Danau kawah vulkanik dengan air berwarna putih kehijauan yang memukau di dataran tinggi Bandung Selatan.",
    category: "wisata",
    location: "Ciwidey, Bandung",
    lat: -7.1662,
    lng: 107.402,
    tags: ["Wisata Alam", "Bandung", "Fotografi"],
    icon: Mountain,
  },
  {
    slug: "tebing-keraton-dago",
    title: "Tebing Keraton Dago",
    desc: "Spot terbaik menikmati panorama lautan kabut pagi hari di atas hamparan hutan Taman Hutan Raya.",
    category: "wisata",
    location: "Dago, Bandung",
    lat: -6.8497,
    lng: 107.6205,
    tags: ["Sunrise", "Trekking", "Alam"],
    icon: Camera,
  },
  {
    slug: "situ-patenggang",
    title: "Situ Patenggang",
    desc: "Danau tenang di tengah perkebunan teh dengan perahu dan jalur jalan kaki mengelilingi danau.",
    category: "wisata",
    location: "Rancabali, Bandung",
    lat: -7.1661,
    lng: 107.3577,
    tags: ["Danau", "Keluarga", "Teh"],
    icon: Waves,
  },
  {
    slug: "pantai-pangandaran",
    title: "Pantai Pangandaran",
    desc: "Pantai berpasir panjang dengan ombak ramah untuk berselancar dan cagar alam di ujung timurnya.",
    category: "wisata",
    location: "Pangandaran, Jawa Barat",
    lat: -7.6933,
    lng: 108.6536,
    tags: ["Pantai", "Sunset", "Keluarga"],
    icon: Palmtree,
  },
  {
    slug: "kuliner-malam-jalan-braga",
    title: "Kuliner Malam Jalan Braga",
    desc: "Eksplorasi kafe klasik bergaya kolonial hingga jajanan legendaris khas Sunda di jantung kota Bandung.",
    category: "kuliner",
    location: "Braga, Bandung",
    lat: -6.9167,
    lng: 107.6097,
    tags: ["Kuliner", "Heritage", "Hangout"],
    icon: Utensils,
  },
  {
    slug: "sate-maranggi",
    title: "Sate Maranggi Purwakarta",
    desc: "Sate daging domba berbumbu ketumbar dan kecap, disajikan dengan nasi timbel dan sambal oncom.",
    category: "kuliner",
    location: "Purwakarta, Jawa Barat",
    lat: -6.5569,
    lng: 107.4433,
    tags: ["Kuliner", "Sate", "Tradisional"],
    icon: Soup,
  },
  {
    slug: "kopi-aki-bandoeng",
    title: "Kopi Aki Bandoeng",
    desc: "Kedai kopi susu gula aren yang jadi favorit warga lokal untuk nongkrong sore.",
    category: "kuliner",
    location: "Bandung",
    lat: -6.9,
    lng: 107.61,
    tags: ["Kopi", "Nongkrong", "Murah"],
    icon: Coffee,
  },
  {
    slug: "pasar-lembang",
    title: "Pasar Kuliner Lembang",
    desc: "Pasar pagi dengan aneka jajanan pasar, bandrek, dan oleh-oleh khas dataran tinggi Lembang.",
    category: "kuliner",
    location: "Lembang, Bandung Barat",
    lat: -6.8123,
    lng: 107.6175,
    tags: ["Jajanan", "Pagi", "Oleh-oleh"],
    icon: Store,
  },
];

export const categoryLabels: Record<Category, string> = {
  wisata: "Wisata Alam",
  kuliner: "Kuliner",
};
