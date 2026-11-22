import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

export const VALUES = [
  {
    number: "01",
    title: "Quality Products",
    description:
      "Explore nail colors and finishes for your next manicure or pedicure.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Clean & Comfortable",
    description:
      "Take time for yourself with a manicure, pedicure, or other salon service.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Professional Care",
    description:
      "Choose from nail, waxing, and eyelash services.",
    icon: HeartHandshake,
  },
] as const;

export const SERVICES = [
  {
    title: "Nail Enhancement",
    description: "Shape, length, and finishes designed to make your personal style feel effortless.",
    image: "/images/home/pink-stiletto-extensions.webp",
    alt: "Matte pink stiletto nail extensions",
  },
  {
    title: "Pedicure",
    description: "A refreshing, detail-focused treatment for polished toes and a moment to unwind.",
    image: "/images/home/pedicure-with-orchids.webp",
    alt: "Pale pink pedicure with orchids",
  },
  {
    title: "Waxing",
    description: "Thoughtful beauty care for a smooth, clean finish in a comfortable setting.",
    image: "/images/home/leg-waxing-card.webp",
    alt: "Waxing treatment on a lower leg",
  },
  {
    title: "Eyelashes",
    description: "Natural-looking lash details that bring a soft, finished look to every day.",
    image: "/images/home/lash-extensions-card.webp",
    alt: "Eyelash extensions being applied with tweezers",
  },
] as const;
