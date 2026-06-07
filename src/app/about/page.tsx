import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = { title: "About", description: "BuildMate Hardware story, mission, values, and customer promise." };

export default function AboutPage() {
  const values = ["Reliable stock", "Practical advice", "Fair pricing", "Trade support", "Local delivery", "Project confidence"];
  const timeline = ["Founded as a neighborhood supply counter", "Expanded paint, plumbing, and electrical departments", "Added contractor quote desk", "Launched local delivery and rental demos"];
  return (
    <div className="container-shell py-10">
      <section className="rounded-lg bg-primary p-8 text-white">
        <p className="text-sm font-black uppercase tracking-wide text-secondary">About</p>
        <h1 className="mt-2 text-4xl font-black">{siteConfig.businessName}</h1>
        <p className="mt-3 max-w-2xl text-white/75">A ready-to-customize hardware store template built around trust, stock clarity, service, and contractor-friendly commerce.</p>
      </section>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.8fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black">Business story</h2>
          <p className="mt-3 leading-7 text-muted">BuildMate Hardware is a placeholder brand for a practical local supplier serving homeowners, tradespeople, and project teams. The content is designed to be swapped quickly for any hardware, tool, building material, paint, plumbing, or electrical supplier.</p>
          <h2 className="mt-7 text-2xl font-black">Mission</h2>
          <p className="mt-3 leading-7 text-muted">Help customers get the right products, fast advice, and reliable fulfillment from small repairs to full builds.</p>
        </section>
        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black">Why customers trust us</h2>
          <div className="mt-4 grid gap-3">{values.map((value) => <div key={value} className="rounded bg-slate-50 p-3 font-black">{value}</div>)}</div>
        </section>
      </div>
      <section className="mt-10 grid gap-4 md:grid-cols-4">{["Store Manager", "Trade Desk Lead", "Paint Specialist", "Rental Coordinator"].map((role) => <div key={role} className="rounded-lg bg-white p-5 text-center shadow-sm"><div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full bg-slate-100 font-black text-primary">BM</div><h3 className="font-black">{role}</h3><p className="text-sm text-muted">Placeholder team member</p></div>)}</section>
      <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6"><h2 className="text-2xl font-black">Timeline</h2><div className="mt-4 grid gap-3">{timeline.map((item, index) => <p key={item} className="rounded bg-slate-50 p-3 font-bold">{index + 1}. {item}</p>)}</div></section>
      <div className="mt-8 flex flex-wrap gap-3"><Link className="rounded-md bg-primary px-5 py-3 font-black text-white" href="/products">Shop Products</Link><Link className="rounded-md border border-slate-300 px-5 py-3 font-black" href="/quote">Request Quote</Link></div>
    </div>
  );
}
