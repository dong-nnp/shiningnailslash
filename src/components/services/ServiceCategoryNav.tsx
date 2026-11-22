import { SERVICE_CATEGORIES } from "@/constants/services";

const SHORT_LABELS: Record<string, string> = {
  "manicure-pedicure": "Manicure & Pedicure",
  "nail-enhancement": "Nail Enhancement",
  additional: "Additional",
  "kids-services": "Kid’s Services",
  waxing: "Waxing",
  eyelashes: "Eyelashes",
};

export function ServiceCategoryNav() {
  return (
    <nav
      id="service-menu"
      aria-label="Service categories"
      className="sticky top-[76px] z-30 border-b border-primary/25 bg-background/95 backdrop-blur-lg lg:top-[84px]"
    >
      <div className="site-container overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex min-w-max items-center gap-2 py-3 lg:min-w-0 lg:flex-wrap lg:justify-center">
          {SERVICE_CATEGORIES.map((category) => (
            <li key={category.id}>
              <a
                href={`#${category.id}`}
                className="inline-flex min-h-11 items-center whitespace-nowrap rounded-sm border border-primary/35 px-4 text-xs font-semibold uppercase tracking-[0.09em] text-primary transition duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {SHORT_LABELS[category.id]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
