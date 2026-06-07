"use client";

import { useState } from "react";
import { useApp } from "@/providers/AppProvider";
import { FormInput } from "@/components/forms/FormInput";
import { FormSelect } from "@/components/forms/FormSelect";
import { FormTextarea } from "@/components/forms/FormTextarea";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { faqs } from "@/data/faqs";
import { isValidEmail, isValidPhone } from "@/lib/utils";

const benefits = ["Trade pricing", "Bulk quotes", "Fast pickup", "Job-site delivery", "Repeat ordering", "Dedicated support", "Project lists", "Account statements placeholder"];

export default function ContractorsPage() {
  const { saveSubmission, toast } = useApp();
  const [message, setMessage] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!isValidEmail(String(formData.get("email") || "")) || !isValidPhone(String(formData.get("phone") || ""))) return setMessage("Enter valid email and phone.");
    saveSubmission("bm_contractors", Object.fromEntries(formData.entries()));
    setMessage("Contractor application saved.");
    event.currentTarget.reset();
    toast("Contractor application submitted");
  }
  return (
    <div className="container-shell py-10">
      <section className="rounded-lg bg-primary p-8 text-white">
        <p className="text-sm font-black uppercase tracking-wide text-secondary">Contractor accounts</p>
        <h1 className="mt-2 text-4xl font-black">Your supply partner for every job site.</h1>
        <p className="mt-3 max-w-2xl text-white/75">Trade-ready support for quotes, pickup, delivery, project lists, and repeat ordering.</p>
      </section>
      <div className="mt-8 grid gap-3 md:grid-cols-4">{benefits.map((benefit) => <div key={benefit} className="rounded-lg bg-white p-4 font-black shadow-sm">{benefit}</div>)}</div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.8fr]">
        <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2" onSubmit={submit}>
          <h2 className="text-2xl font-black md:col-span-2">Contractor account application</h2>
          {message ? <p className="rounded bg-slate-100 p-3 text-sm font-bold md:col-span-2">{message}</p> : null}
          <FormInput label="Name" name="name" required /><FormInput label="Company" name="company" required />
          <FormSelect label="Trade type" name="tradeType"><option>General contractor</option><option>Electrician</option><option>Plumber</option><option>Builder</option><option>Painter</option></FormSelect>
          <FormInput label="Email" name="email" type="email" required /><FormInput label="Phone" name="phone" required /><FormInput label="City" name="city" required />
          <FormInput label="Years in business" name="yearsInBusiness" type="number" min="0" /><FormInput label="Monthly supply estimate" name="monthlySupplyEstimate" />
          <div className="md:col-span-2"><FormTextarea label="Message" name="message" /></div>
          <button className="rounded-md bg-primary px-5 py-3 font-black text-white md:col-span-2" type="submit">Apply now</button>
        </form>
        <FAQAccordion faqs={faqs.filter((faq) => faq.category === "Contractor accounts" || faq.category === "Bulk quotes" || faq.category === "Delivery")} />
      </div>
    </div>
  );
}
