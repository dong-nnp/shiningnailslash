export interface PolicyAction {
  label: string;
  href: string;
}

export interface PolicySection {
  id: string;
  navLabel: string;
  title: string;
  paragraphs: readonly string[];
  action?: PolicyAction;
}

export const POLICY_PAGE_COPY = {
  heroEyebrow: "Salon Policy",
  heroTitle: "A Better Experience",
  heroAccent: "Starts With Clarity.",
  heroDescription:
    "Our salon guidelines are designed to help create a smooth, comfortable, and respectful experience for every Shining Nails & Lash guest.",
  heroSupportingText:
    "If you have questions about a policy before your visit, please contact our team.",
  contactLabel: "Contact Us",
  bookingLabel: "Book Appointment",
  introductionEyebrow: "Before Your Visit",
  introductionTitle: "Salon guidelines, made simple.",
  introduction:
    "At Shining Nails & Lash, we want every visit to feel relaxed and well organized. The guidelines below provide general information for appointments, service concerns, promotions, and salon etiquette.",
  navigationLabel: "Policy Sections",
  ctaEyebrow: "Questions About Our Policies?",
  ctaTitle: "We are happy to help before your visit.",
  ctaDescription:
    "If you have questions about any salon guideline before your visit, please contact Shining Nails & Lash directly.",
  callLabel: "Call Us",
} as const;

export const POLICY_SECTIONS: readonly PolicySection[] = [
  {
    id: "appointments",
    navLabel: "Appointments",
    title: "Appointments",
    paragraphs: [
      "Appointments help us prepare for your visit and provide the best possible experience. Guests are encouraged to book ahead when possible, especially for longer or more detailed services.",
      "For booking assistance, please contact the salon directly.",
    ],
  },
  {
    id: "cancellations",
    navLabel: "Cancellations",
    title: "Cancellations & Changes",
    paragraphs: [
      "If your plans change, please contact Shining Nails & Lash as soon as possible so our team can assist with rescheduling your appointment.",
      "For current cancellation or rescheduling requirements, please contact the salon.",
    ],
  },
  {
    id: "late-arrivals",
    navLabel: "Late Arrivals",
    title: "Late Arrivals",
    paragraphs: [
      "Arriving on time helps us provide your full scheduled service. If you expect to be late, please call the salon so our team can advise you on available options.",
    ],
  },
  {
    id: "service-satisfaction",
    navLabel: "Service Satisfaction",
    title: "Service Satisfaction",
    paragraphs: [
      "If you have a concern about a service, please let our team know as soon as possible. We want the opportunity to understand the issue and discuss an appropriate solution.",
    ],
  },
  {
    id: "health-safety",
    navLabel: "Health & Safety",
    title: "Health & Safety",
    paragraphs: [
      "We work to maintain a clean and comfortable salon environment for guests and team members.",
      "Please let your technician know about relevant sensitivities, allergies, or concerns before a service so the team can discuss your visit with you.",
    ],
  },
  {
    id: "guests",
    navLabel: "Children & Guests",
    title: "Children & Guests",
    paragraphs: [
      "To help maintain a comfortable environment, guests are encouraged to consider salon space and supervision when bringing children or additional visitors.",
    ],
  },
  {
    id: "personal-belongings",
    navLabel: "Personal Belongings",
    title: "Personal Belongings",
    paragraphs: [
      "Guests are encouraged to keep personal items with them and take care with valuables while visiting the salon.",
    ],
  },
  {
    id: "payments",
    navLabel: "Payments & Pricing",
    title: "Payments & Pricing",
    paragraphs: [
      "Service pricing may vary depending on the selected service, length, design, or additional options. Please review our Services page for current displayed pricing.",
      "Contact the salon if you have questions about service pricing.",
    ],
    action: { label: "View Services", href: "/services" },
  },
  {
    id: "promotions",
    navLabel: "Promotions",
    title: "Promotions",
    paragraphs: [
      "Contact Shining Nails & Lash if you have questions about current promotions.",
    ],
    action: { label: "Plan Your Visit", href: "/promotion" },
  },
] as const;
