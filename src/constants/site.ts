const address = ["1450 Capitol Tr #112", "Newark, DE 19711"] as const;
const mapQuery = encodeURIComponent(address.join(", "));
const phone = "302-737-6000";
const weekdayHours = "9:30 AM – 7:30 PM";
const instagramHandle = "shiningnailslash";

export const SITE_INFO = {
  name: "Shining Nails & Lash",
  logoName: "Shining Nails Lash",
  phone,
  phoneHref: "tel:+1" + phone.replaceAll("-", ""),
  address,
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=" + mapQuery,
  mapEmbedUrl: "https://www.google.com/maps?q=" + mapQuery + "&output=embed",
  facebookUrl: "https://www.facebook.com/shiningnaillash",
  instagramHandle,
  instagramUrl: "https://www.instagram.com/" + instagramHandle,
  reviewUrl: "https://g.page/r/CSqaygcVkyvXEBM/review",
  hours: [
    { days: "Monday", time: weekdayHours },
    { days: "Tuesday", time: "Closed" },
    { days: "Wednesday", time: weekdayHours },
    { days: "Thursday", time: weekdayHours },
    { days: "Friday", time: weekdayHours },
    { days: "Saturday", time: "9:30 AM – 7:00 PM" },
    { days: "Sunday", time: "10:00 AM – 5:00 PM" },
  ],
} as const;

export const NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "First Visit", href: "/promotion" },
  { label: "Booking", href: "/booking" },
  { label: "Gallery", href: "/gallery" },
  { label: "Policy", href: "/policy" },
  { label: "Contact", href: "/contact" },
] as const;
