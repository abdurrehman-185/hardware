"use client";

import { useState } from "react";
import { rentals } from "@/data/rentals";
import { RentalCard } from "@/components/cards/RentalCard";
import { FormInput } from "@/components/forms/FormInput";
import { FormSelect } from "@/components/forms/FormSelect";
import { FormTextarea } from "@/components/forms/FormTextarea";
import { useApp } from "@/providers/AppProvider";
import { buildOrderNumber, isValidEmail, isValidPhone } from "@/lib/utils";

export default function RentalsPage() {
  const { saveSubmission, toast } = useApp();
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const start = String(formData.get("startDate"));
    const end = String(formData.get("endDate"));
    if (!selected.length) return setMessage("Select at least one rental item.");
    if (!isValidEmail(String(formData.get("email") || "")) || !isValidPhone(String(formData.get("phone") || ""))) return setMessage("Enter valid email and phone.");
    if (end < start) return setMessage("Rental end date must be after start date.");
    const requestId = buildOrderNumber("RENTAL");
    saveSubmission("bm_rentals", { requestId, selectedItems: selected, ...Object.fromEntries(formData.entries()) });
    setMessage(`Rental request saved: ${requestId}`);
    setSelected([]);
    event.currentTarget.reset();
    toast("Rental request submitted");
  }
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Tool rental</p>
      <h1 className="mt-2 text-4xl font-black">Rent equipment for short jobs and one-off projects.</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{rentals.map((rental) => <RentalCard key={rental.id} rental={rental} selectable selected={selected.includes(rental.id)} onToggle={() => setSelected((ids) => ids.includes(rental.id) ? ids.filter((id) => id !== rental.id) : [...ids, rental.id])} />)}</div>
      <form className="mt-10 grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2" onSubmit={submit}>
        <h2 className="text-2xl font-black md:col-span-2">Rental request form</h2>
        {message ? <p className="rounded bg-slate-100 p-3 text-sm font-bold md:col-span-2">{message}</p> : null}
        <FormInput label="Name" name="name" required /><FormInput label="Email" name="email" type="email" required /><FormInput label="Phone" name="phone" required />
        <FormInput label="Rental start date" name="startDate" type="date" required /><FormInput label="Rental end date" name="endDate" type="date" required />
        <FormSelect label="Pickup or delivery" name="method"><option>Pickup</option><option>Delivery</option></FormSelect>
        <div className="md:col-span-2"><FormTextarea label="Notes" name="notes" /></div>
        <button className="rounded-md bg-primary px-5 py-3 font-black text-white md:col-span-2" type="submit">Submit rental request</button>
      </form>
    </div>
  );
}
