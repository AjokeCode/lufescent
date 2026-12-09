"use client";

import { FormEvent, useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";

const field =
  "w-full rounded-xl border border-espresso/20 bg-white px-4 py-3 outline-none transition focus:border-gold";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", location: "", message: "" });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = `Hello Lufescent, my name is ${form.name} from ${form.location}.\n\n${form.message}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">Your name</label>
        <input id="name" required className={field} value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div>
        <label htmlFor="location" className="mb-1 block text-sm font-medium">Your location</label>
        <input id="location" required className={field} value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">How can we help?</label>
        <textarea id="message" required rows={5} className={field} value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button type="submit"
        className="w-full rounded-full bg-espresso px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-gold">
        Send via WhatsApp
      </button>
    </form>
  );
}