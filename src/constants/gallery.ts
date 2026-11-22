export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  thumbnailPosition: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: "/images/gallery/nude-almond-nails.webp",
    alt: "Glossy nude almond manicure",
    label: "Nude & Minimal",
    width: 1600,
    height: 1600,
    thumbnailPosition: "65% center",
  },
  {
    id: 2,
    src: "/images/gallery/pink-french-gem-nails.webp",
    alt: "Pink French manicure with white tips and gem accents",
    label: "French Details",
    width: 1344,
    height: 1404,
    thumbnailPosition: "center 66%",
  },
  {
    id: 3,
    src: "/images/gallery/peach-lavender-nails.webp",
    alt: "Peach and lavender nail art with curved lines and gem accents",
    label: "Modern Nail Art",
    width: 1600,
    height: 1600,
    thumbnailPosition: "center 74%",
  },
];
