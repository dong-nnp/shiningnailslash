export interface ServicePrice {
  name: string;
  price: string;
  gel?: string;
}

export interface ServiceCategory {
  id: string;
  eyebrow: string;
  title: string;
  services: ServicePrice[];
}

export const PAYMENT_NOTICE = {
  title: "Cash Preferred",
  description: "A 3% processing fee will be added to all credit card transactions.",
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "manicure-pedicure",
    eyebrow: "Nail Care",
    title: "Manicure & Pedicure",
    services: [
      { name: "Manicure", price: "$20", gel: "$32 & up" },
      { name: "Pedicure", price: "$35", gel: "$45 & up" },
      { name: "Organic Spa Pedicure", price: "$45", gel: "$55 & up" },
      { name: "Color Change Hand", price: "$12", gel: "$22 & up" },
      { name: "Color Change Toe", price: "$17", gel: "$27 & up" },
    ],
  },
  {
    id: "nail-enhancement",
    eyebrow: "Shape & Finish",
    title: "Nail Enhancement",
    services: [
      { name: "Acrylic Full Set", price: "$36", gel: "$46 & up" },
      { name: "Acrylic Fill In", price: "$30", gel: "$36 & up" },
      { name: "Crystal Full Set", price: "$40", gel: "$50 & up" },
      { name: "Crystal Fill In", price: "$30", gel: "$40 & up" },
      { name: "Pink & White Full Set", price: "$70 & up" },
      { name: "Pink & White Fill In", price: "$55 & up" },
      { name: "UV Gel Full Set", price: "$55", gel: "$65 & up" },
      { name: "UV Gel Fill In", price: "$32", gel: "$42 & up" },
      { name: "White Tip Full Set", price: "$45 & up" },
      { name: "White Tip Fill In", price: "$30 & up" },
      { name: "Ombre Full Set", price: "$70 & up" },
      { name: "Ombre Fill In", price: "$50 & up" },
      { name: "Dip Manicure", price: "$45 & up" },
      { name: "Dip Powder Full Set", price: "$60 & up" },
    ],
  },
  {
    id: "additional",
    eyebrow: "Finishing Touches",
    title: "Additional Nail Services",
    services: [
      { name: "Nail Repair", price: "$5" },
      { name: "Nails Design", price: "$4 each" },
      { name: "Nails Cut Down", price: "$3" },
      { name: "Nails Remove", price: "$15" },
      { name: "Special Shape", price: "$5" },
    ],
  },
  {
    id: "kids-services",
    eyebrow: "For Younger Guests",
    title: "Kid’s Services",
    services: [
      { name: "Manicure Kids", price: "$15", gel: "$25 & up" },
      { name: "Pedicure Kids", price: "$25", gel: "$35 & up" },
    ],
  },
  {
    id: "waxing",
    eyebrow: "Beauty Care",
    title: "Waxing Services",
    services: [
      { name: "Eyebrow", price: "$12 & up" },
      { name: "Lip", price: "$6 & up" },
      { name: "Chin", price: "$10 & up" },
      { name: "Under Arm", price: "$25 & up" },
      { name: "Half Leg", price: "$35 & up" },
      { name: "Full Leg", price: "$60 & up" },
      { name: "Bikini", price: "$45 & up" },
    ],
  },
  {
    id: "eyelashes",
    eyebrow: "Lash Services",
    title: "Eyelash Services",
    services: [
      { name: "Eyelash", price: "$45 & up" },
    ],
  },
];

export const SERVICE_ENTRY_COUNT = SERVICE_CATEGORIES.reduce(
  (total, category) => total + category.services.length,
  0,
);
