import type { LucideIcon } from "lucide-react";
import { Camera, Coffee, Mountain, Palmtree, Soup, Store, Utensils, Waves } from "lucide-react";

export type Category = "wisata" | "kuliner";

export type Destination = {
  slug: string;
  title: string;
  desc: string;
  category: Category;
  location: string;
  tags: string[];
  icon: LucideIcon;
};

export const destinations: Destination[] = [
  {
    slug: "kawah-putih-ciwidey",
    title: "Kawah Putih Ciwidey",
    desc: "Danau kawah vulkanik dengan air berwarna putih kehijauan yang memukau di dataran tinggi Bandung Selatan.",
    category: "wisata",
    location: "Ciwidey, Bandung",
    tags: ["Wisata Alam", "Bandung", "Fotografi"],
    icon: Mountain,
  },
  {
    slug: "tebing-keraton-dago",
    title: "Tebing Keraton Dago",
    desc: "Spot terbaik menikmati panorama lautan kabut pagi hari di atas hamparan hutan Taman Hutan Raya.",
    category: "wisata",
    location: "Dago, Bandung",
    tags: ["Sunrise", "Trekking", "Alam"],
    icon: Camera,
  },
  {
    slug: "situ-patenggang",
    title: "Situ Patenggang",
    desc: "Danau tenang di tengah perkebunan teh dengan perahu dan jalur jalan kaki mengelilingi danau.",
    category: "wisata",
    location: "Rancabali, Bandung",
    tags: ["Danau", "Keluarga", "Teh"],
    icon: Waves,
  },
  {
    slug: "pantai-pangandaran",
    title: "Pantai Pangandaran",
    desc: "Pantai berpasir panjang dengan ombak ramah untuk berselancar dan cagar alam di ujung timurnya.",
    category: "wisata",
    location: "Pangandaran, Jawa Barat",
    tags: ["Pantai", "Sunset", "Keluarga"],
    icon: Palmtree,
  },
  {
    slug: "kuliner-malam-jalan-braga",
    title: "Kuliner Malam Jalan Braga",
    desc: "Eksplorasi kafe klasik bergaya kolonial hingga jajanan legendaris khas Sunda di jantung kota Bandung.",
    category: "kuliner",
    location: "Braga, Bandung",
    tags: ["Kuliner", "Heritage", "Hangout"],
    icon: Utensils,
  },
  {
    slug: "sate-maranggi",
    title: "Sate Maranggi Purwakarta",
    desc: "Sate daging domba berbumbu ketumbar dan kecap, disajikan dengan nasi timbel dan sambal oncom.",
    category: "kuliner",
    location: "Purwakarta, Jawa Barat",
    tags: ["Kuliner", "Sate", "Tradisional"],
    icon: Soup,
  },
  {
    slug: "kopi-aki-bandoeng",
    title: "Kopi Aki Bandoeng",
    desc: "Kedai kopi susu gula aren yang jadi favorit warga lokal untuk nongkrong sore.",
    category: "kuliner",
    location: "Bandung",
    tags: ["Kopi", "Nongkrong", "Murah"],
    icon: Coffee,
  },
  {
    slug: "pasar-lembang",
    title: "Pasar Kuliner Lembang",
    desc: "Pasar pagi dengan aneka jajanan pasar, bandrek, dan oleh-oleh khas dataran tinggi Lembang.",
    category: "kuliner",
    location: "Lembang, Bandung Barat",
    tags: ["Jajanan", "Pagi", "Oleh-oleh"],
    icon: Store,
  },
];

export const categoryLabels: Record<Category, string> = {
  wisata: "Wisata Alam",
  kuliner: "Kuliner",
};
