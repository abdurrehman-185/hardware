"use client";

import { useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { faqs } from "@/data/faqs";
import { useApp } from "@/providers/AppProvider";
import { FormInput } from "@/components/forms/FormInput";
import { FormSelect } from "@/components/forms/FormSelect";
import { FormTextarea } from "@/components/forms/FormTextarea";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { isValidEmail, isValidPhone } from "@/lib/utils";

export default function ContactPage() {
  const { saveSubmission, toast } = useApp();
  const [message, setMessage] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!formData.get("consent")) return setMessage("Consent is required.");
    if (!isValidEmail(String(formData.get("email") || "")) || !isValidPhone(String(formData.get("phone") || ""))) return setMessage("Enter valid email and phone.");
    saveSubmission("bm_contacts", Object.fromEntries(formData.entries()));
    setMessage("Contact message saved.");
    event.currentTarget.reset();
    toast("Form submitted");
  }
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Contact</p>
      <h1 className="mt-2 text-4xl font-black">Talk to the hardware team.</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_.8fr]">
        <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2" onSubmit={submit}>
          {message ? <p className="rounded bg-slate-100 p-3 text-sm font-bold md:col-span-2">{message}</p> : null}
          <FormInput label="First name" name="firstName" required /><FormInput label="Last name" name="lastName" required /><FormInput label="Email" name="email" type="email" required /><FormInput label="Phone" name="phone" required />
          <div className="md:col-span-2"><FormSelect label="Reason" name="reason"><option>General question</option><option>Product availability</option><option>Order issue</option><option>Quote request</option><option>Contractor account</option><option>Rental question</option><option>Delivery question</option><option>Feedback</option></FormSelect></div>
          <div className="md:col-span-2"><FormTextarea label="Message" name="message" required /></div>
          <label className="flex items-center gap-3 text-sm font-bold md:col-span-2"><input type="checkbox" name="consent" /> I agree to be contacted about this request.</label>
          <button className="rounded-md bg-primary px-5 py-3 font-black text-white md:col-span-2" type="submit">Send message</button>
        </form>
        <aside className="space-y-5">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-xl font-black">Contact details</h2><p className="mt-3 text-muted">{siteConfig.phone}</p><p className="text-muted">{siteConfig.email}</p><p className="text-muted">{siteConfig.mainAddress}</p><a className="mt-4 inline-flex rounded-md bg-secondary px-4 py-3 font-black text-white" href={`https://wa.me/${siteConfig.whatsappNumber}`}>WhatsApp placeholder</a></div>
          <FAQAccordion faqs={faqs.slice(0, 5)} />
        </aside>
      </div>
    </div>
  );
}
