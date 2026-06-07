"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, Hammer, MapPin, ShieldCheck, Truck, Users, Wrench } from "lucide-react";
import { categories } from "@/data/categories";
import { deals } from "@/data/deals";
import { featuredProducts } from "@/data/products";
import { services } from "@/data/services";
import { rentals } from "@/data/rentals";
import { projectGuides } from "@/data/projectGuides";
import { reviews } from "@/data/reviews";
import { locations } from "@/data/locations";
import { siteConfig } from "@/data/siteConfig";
import { SearchBar } from "@/components/commerce/SearchBar";
import { StoreSelector } from "@/components/commerce/StoreSelector";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { DealCard } from "@/components/cards/DealCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { RentalCard } from "@/components/cards/RentalCard";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { LocationCard } from "@/components/cards/LocationCard";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { FormInput } from "@/components/forms/FormInput";
import { FormSelect } from "@/components/forms/FormSelect";
import { useApp } from "@/providers/AppProvider";

const trust = ["Same-day pickup", "Contractor pricing", "Tool rental", "Bulk order support", "Expert advice"];
const benefits = ["Bulk pricing", "Quote support", "Credit account placeholder", "Job-site delivery", "Repeat order lists", "Dedicated support", "VAT/tax invoice placeholder", "Project material lists"];

export default function HomePage() {
  const { saveSubmission, toast } = useApp();
  function submitNewsletter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    saveSubmission("bm_newsletter", Object.fromEntries(formData.entries()));
    event.currentTarget.reset();
    toast("Newsletter signup saved");
  }

  return (
    <>
      <section className="industrial-grid bg-paper">
        <div className="container-shell grid gap-8 py-10 md:grid-cols-[1.05fr_.95fr] md:py-16">
          <div>
            <div className="mb-5 max-w-2xl"><SearchBar large /></div>
            <StoreSelector />
            <h1 className="mt-7 max-w-3xl text-4xl font-black leading-tight text-ink md:text-6xl">Everything You Need to Build, Repair, and Renovate.</h1>
            <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-muted">Shop tools, hardware, paint, plumbing, electrical supplies, building materials, and contractor essentials all in one place.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="rounded-md bg-primary px-5 py-3 font-black text-white" href="/products">Shop Products</Link>
              <Link className="rounded-md border border-primary px-5 py-3 font-black text-primary" href="/quote">Request a Quote</Link>
              <Link className="rounded-md border border-slate-300 bg-white px-5 py-3 font-black text-ink" href="/locations">Find Nearest Store</Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {trust.map((item) => <span key={item} className="rounded-full bg-white px-3 py-2 text-sm font-black text-primary shadow-sm">{item}</span>)}
            </div>
          </div>
          <div className="grid gap-4">
            <div className="grid min-h-[360px] grid-cols-2 gap-4">
              {["Power Tools", "Paint Mixing", "Bulk Materials", "Tool Rental"].map((label, index) => (
                <div key={label} className={`product-visual flex items-end rounded-lg bg-gradient-to-br p-4 text-white shadow-soft ${["from-slate-900 via-slate-600 to-orange-500", "from-sky-900 via-teal-500 to-orange-300", "from-stone-800 via-stone-500 to-emerald-700", "from-yellow-600 via-orange-500 to-slate-800"][index]}`}>
                  <span className="relative z-10 text-lg font-black">{label}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["5,000+ products", "Open 7 days", "Bulk quotes available", "Local delivery"].map((item) => <div key={item} className="rounded-lg bg-white p-4 text-center font-black shadow-sm">{item}</div>)}
            </div>
          </div>
        </div>
      </section>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="text-sm font-black uppercase tracking-wide text-secondary">Departments</p><h2 className="text-3xl font-black text-ink">Shop by project or trade</h2></div>
          <Link className="hidden items-center gap-2 font-black text-accent md:inline-flex" href="/departments">All departments <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div>
      </SectionReveal>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6"><p className="text-sm font-black uppercase tracking-wide text-secondary">Featured stock</p><h2 className="text-3xl font-black text-ink">Ready for pickup, delivery, or quote</h2></div>
        <ProductGrid products={featuredProducts} compact />
      </SectionReveal>

      <SectionReveal className="bg-primary py-12 text-white">
        <div className="container-shell grid gap-8 md:grid-cols-[.9fr_1.1fr]">
          <div>
            <Users className="h-10 w-10 text-secondary" />
            <h2 className="mt-4 text-3xl font-black">Built for Contractors, Tradespeople, and Project Teams.</h2>
            <p className="mt-4 text-white/75">Get the right supplies moving faster with trade-focused quoting, repeat order support, and job-site delivery placeholders.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="rounded-md bg-secondary px-5 py-3 font-black text-white" href="/contractors">Apply for Contractor Account</Link>
              <Link className="rounded-md border border-white/30 px-5 py-3 font-black" href="/quote">Request Bulk Quote</Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => <div key={benefit} className="rounded-lg border border-white/10 bg-white/10 p-4 font-bold">{benefit}</div>)}
          </div>
        </div>
      </SectionReveal>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6"><p className="text-sm font-black uppercase tracking-wide text-secondary">Deals</p><h2 className="text-3xl font-black text-ink">Weekly savings and trade offers</h2></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{deals.slice(0, 4).map((deal) => <DealCard key={deal.id} deal={deal} />)}</div>
      </SectionReveal>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6"><p className="text-sm font-black uppercase tracking-wide text-secondary">Services</p><h2 className="text-3xl font-black text-ink">Helpful store services</h2></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div>
      </SectionReveal>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6"><p className="text-sm font-black uppercase tracking-wide text-secondary">Tool rental</p><h2 className="text-3xl font-black text-ink">Rent the tool, finish the job</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{rentals.slice(0, 6).map((rental) => <RentalCard key={rental.id} rental={rental} />)}</div>
      </SectionReveal>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6"><p className="text-sm font-black uppercase tracking-wide text-secondary">Project helper</p><h2 className="text-3xl font-black text-ink">Common project checklists</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projectGuides.map((guide) => (
            <Link key={guide.slug} href="/project-guides" className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:shadow-soft">
              <Hammer className="h-7 w-7 text-secondary" />
              <h3 className="mt-4 font-black">{guide.title}</h3>
              <p className="mt-2 text-sm text-muted">{guide.difficulty} / {guide.estimatedTime}</p>
            </Link>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6"><p className="text-sm font-black uppercase tracking-wide text-secondary">Reviews</p><h2 className="text-3xl font-black text-ink">Trusted by homeowners and trade professionals</h2></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{reviews.slice(0, 6).map((review) => <ReviewCard key={review.id} review={review} />)}</div>
      </SectionReveal>

      <SectionReveal className="container-shell py-12">
        <div className="mb-6"><p className="text-sm font-black uppercase tracking-wide text-secondary">Locations</p><h2 className="text-3xl font-black text-ink">Shop from a nearby branch</h2></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{locations.slice(0, 5).map((location) => <LocationCard key={location.id} location={location} />)}</div>
      </SectionReveal>

      <section className="bg-white py-12">
        <div className="container-shell grid gap-6 md:grid-cols-[.9fr_1.1fr]">
          <div>
            <ShieldCheck className="h-10 w-10 text-secondary" />
            <h2 className="mt-4 text-3xl font-black">Trade updates and project offers</h2>
            <p className="mt-2 text-muted">Get seasonal deals, contractor specials, and practical project reminders.</p>
          </div>
          <form className="grid gap-3 rounded-lg border border-slate-200 bg-paper p-4 md:grid-cols-3" onSubmit={submitNewsletter}>
            <FormInput label="Email" name="email" type="email" required />
            <FormSelect label="Customer type" name="customerType" required>
              {["Homeowner", "Contractor", "Electrician", "Plumber", "Builder", "DIY customer"].map((item) => <option key={item}>{item}</option>)}
            </FormSelect>
            <button className="rounded-md bg-primary px-4 py-3 font-black text-white md:mt-7" type="submit">Sign up</button>
          </form>
        </div>
      </section>
    </>
  );
}
