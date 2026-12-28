"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return sent ? (
    <div className="rounded-2xl border border-forest-100 bg-cream-100 p-10 text-center">
      <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden />
      <p className="mt-4 font-display text-xl text-forest-800">Message received!</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Thank you for reaching out. Our team typically replies within one
        business day. For urgent queries, WhatsApp is fastest.
      </p>
    </div>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-forest-800">
            Full name
          </label>
          <input
            id="name"
            required
            className="w-full rounded-lg border border-forest-200 bg-card px-4 py-2.5 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-forest-800">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="w-full rounded-lg border border-forest-200 bg-card px-4 py-2.5 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-forest-800">
            Country
          </label>
          <input
            id="country"
            className="w-full rounded-lg border border-forest-200 bg-card px-4 py-2.5 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
          />
        </div>
        <div>
          <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-forest-800">
            I&apos;m interested in
          </label>
          <select
            id="interest"
            className="w-full rounded-lg border border-forest-200 bg-card px-4 py-2.5 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
          >
            <option>Retail purchase</option>
            <option>Bulk / wholesale order</option>
            <option>Export / container enquiry</option>
            <option>Visiting India to inspect</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-forest-800">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          required
          className="w-full rounded-lg border border-forest-200 bg-card px-4 py-2.5 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-forest-700 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-600 sm:w-auto sm:px-10"
      >
        Send Message
      </button>
    </form>
  );
}
