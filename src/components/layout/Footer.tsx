import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { categories } from "@/data/categories";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-shell grid gap-8 py-12 md:grid-cols-4">
        <div>
          <div className="text-2xl font-black">{siteConfig.businessName}</div>
          <p className="mt-2 text-sm text-white/75">{siteConfig.description}</p>
          <p className="mt-4 text-sm font-bold">{siteConfig.phone}</p>
          <p className="text-sm text-white/75">{siteConfig.email}</p>
        </div>
        <div>
          <h3 className="font-black">Departments</h3>
          <div className="mt-3 grid gap-2 text-sm text-white/75">
            {categories.slice(0, 8).map((category) => <Link key={category.id} href={`/departments/${category.slug}`}>{category.name}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="font-black">Services</h3>
          <div className="mt-3 grid gap-2 text-sm text-white/75">
            {services.slice(0, 8).map((service) => <Link key={service.id} href="/services">{service.name}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="font-black">Support</h3>
          <div className="mt-3 grid gap-2 text-sm text-white/75">
            <Link href="/contractors">Contractor accounts</Link>
            <Link href="/quote">Request a quote</Link>
            <Link href="/locations">Locations</Link>
            <Link href="/support">FAQ and support</Link>
            <Link href="/admin">Demo admin</Link>
          </div>
          <p className="mt-5 text-xs text-white/60">{siteConfig.openingHours}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">Copyright 2026 {siteConfig.businessName}. Template demo with local mock data.</div>
    </footer>
  );
}
