import type { ServicePrice } from "@/constants/services";

type ServicePriceTableProps = {
  services: ServicePrice[];
  columns?: 1 | 2;
};

const columnHeading = "w-28 pb-4 text-right text-xs font-bold uppercase tracking-[0.16em] text-primary";
const mobileLabel = "block text-[10px] font-bold uppercase tracking-[0.14em] text-primary sm:hidden";
const priceText = "mt-1 block whitespace-nowrap text-sm font-semibold tabular-nums text-ink sm:mt-0";

function PriceTable({ services }: { services: ServicePrice[] }) {
  const hasGel = services.some((service) => service.gel);

  return (
    <table className="block w-full table-fixed border-collapse sm:table" aria-label={hasGel ? "Regular and gel prices" : "Service prices"}>
      <thead className="hidden sm:table-header-group">
        <tr className="border-b border-primary/50">
          <th scope="col" className="pb-4 text-left text-xs font-bold uppercase tracking-[0.16em] text-primary">Service</th>
          <th scope="col" className={columnHeading}>{hasGel ? "Regular" : "Price"}</th>
          {hasGel && <th scope="col" className={columnHeading}>Gel</th>}
        </tr>
      </thead>
      <tbody className="block w-full sm:table-row-group">
        {services.map((service) => (
          <tr key={service.name} className="grid grid-cols-2 border-b border-border/75 py-4 transition duration-200 hover:bg-accent-soft/15 sm:table-row sm:py-0">
            <th scope="row" className="col-span-2 min-w-0 break-words pb-3 text-left text-[15px] font-semibold leading-6 text-ink sm:table-cell sm:py-5 sm:pr-5">
              {service.name}
            </th>
            <td colSpan={hasGel && !service.gel ? 2 : undefined} className="min-w-0 pr-3 sm:py-5 sm:pr-0 sm:text-right">
              <span className={mobileLabel}>{service.gel ? "Regular" : "Price"}</span>
              <span className={priceText}>{service.price}</span>
            </td>
            {service.gel && (
              <td className="min-w-0 border-l border-border pl-4 sm:border-l-0 sm:py-5 sm:pl-0 sm:text-right">
                <span className={mobileLabel}>Gel</span>
                <span className={priceText}>{service.gel}</span>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ServicePriceTable({ services, columns = 1 }: ServicePriceTableProps) {
  if (columns === 2) {
    const midpoint = Math.ceil(services.length / 2);
    const groups = [services.slice(0, midpoint), services.slice(midpoint)];

    return (
      <div className="grid gap-x-12 lg:grid-cols-2">
        {groups.map((group, index) => (
          <PriceTable key={index} services={group} />
        ))}
      </div>
    );
  }

  return <PriceTable services={services} />;
}
