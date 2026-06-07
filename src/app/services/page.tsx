import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/cards/ServiceCard";

export const metadata: Metadata = { title: "Services", description: "Hardware store services including key cutting, paint mixing, rentals, delivery, and contractor quotes." };

export default function ServicesPage() {
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Services</p>
      <h1 className="mt-2 text-4xl font-black">Get the right help with the right supplies.</h1>
      <p className="mt-3 max-w-2xl text-muted">Practical in-store and trade services designed around repair work, renovation projects, and repeat contractor orders.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div>
    </div>
  );
}
