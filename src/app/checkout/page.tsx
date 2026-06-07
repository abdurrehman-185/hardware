"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { locations } from "@/data/locations";
import { useApp } from "@/providers/AppProvider";
import { FormInput } from "@/components/forms/FormInput";
import { FormSelect } from "@/components/forms/FormSelect";
import { FormTextarea } from "@/components/forms/FormTextarea";
import { buildOrderNumber, getLinesTotal, isValidEmail, isValidPhone } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, selectedStore, saveSubmission, clearCart, toast } = useApp();
  const [method, setMethod] = useState("pickup");
  const [error, setError] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    if (!cart.length) return setError("Add at least one cart item before checkout.");
    if (!isValidEmail(email)) return setError("Enter a valid email address.");
    if (!isValidPhone(phone)) return setError("Enter a valid phone number.");
    const orderNumber = buildOrderNumber("ORDER");
    const order = { orderNumber, items: cart, selectedStore, total: getLinesTotal(cart), ...Object.fromEntries(formData.entries()) };
    saveSubmission("bm_orders", order);
    window.localStorage.setItem("bm_last_order", JSON.stringify(order));
    clearCart();
    toast("Order submitted");
    router.push("/order-confirmation");
  }
  return (
    <div className="container-shell py-10">
      <h1 className="text-4xl font-black">Mock checkout</h1>
      <p className="mt-2 text-muted">No real payment is processed. This flow saves the order to localStorage.</p>
      <form className="mt-8 grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2" onSubmit={submit}>
        {error ? <p className="rounded bg-red-50 p-3 text-sm font-bold text-red-700 md:col-span-2">{error}</p> : null}
        <FormInput label="Full name" name="name" required />
        <FormInput label="Email" name="email" type="email" required />
        <FormInput label="Phone" name="phone" required />
        <FormSelect label="Customer type" name="customerType" required><option>Homeowner</option><option>Contractor</option><option>Builder</option><option>DIY customer</option></FormSelect>
        <FormSelect label="Pickup or delivery" name="method" value={method} onChange={(e) => setMethod(e.target.value)}><option value="pickup">Pickup</option><option value="delivery">Delivery</option></FormSelect>
        {method === "delivery" ? <FormInput label="Delivery address" name="address" required /> : <FormSelect label="Selected store" name="store" defaultValue={selectedStore}>{locations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}</FormSelect>}
        <FormInput label="Preferred date" name="preferredDate" type="date" required />
        <FormInput label="Preferred time" name="preferredTime" type="time" required />
        <FormSelect label="Payment method" name="paymentMethod"><option>Pay in store</option><option>Cash on delivery</option><option>Bank transfer placeholder</option><option>Card placeholder</option></FormSelect>
        <div className="md:col-span-2"><FormTextarea label="Order notes" name="notes" /></div>
        <button className="rounded-md bg-primary px-5 py-3 font-black text-white md:col-span-2" type="submit">Place mock order</button>
      </form>
    </div>
  );
}
