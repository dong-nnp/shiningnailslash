import { SITE_INFO } from "@/constants/site";

export function SiteAddress({ className }: { className?: string }) {
  return (
    <a href={SITE_INFO.directionsUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {SITE_INFO.address[0]}<br />{SITE_INFO.address[1]}
    </a>
  );
}
