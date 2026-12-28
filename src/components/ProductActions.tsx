"use client";

import { useState } from "react";
import {
  MessageCircle,
  CreditCard,
  FileText,
  PackageCheck,
  X,
  XCircle,
  ShieldAlert,
} from "lucide-react";
import { whatsappLink, siteConfig } from "@/src/data/site";
import type { Product } from "@/src/data/products";

interface Props {
  product: Product;
}

export default function ProductActions({ product }: Props) {
  const [qty, setQty] = useState("1");
  const [showQuote, setShowQuote] = useState(false);
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteMsg, setQuoteMsg] = useState("");
  const [quoteSent, setQuoteSent] = useState(false);

  const orderMsg = `Hello VAAAV Natural! I would like to order:\n\n• Product: ${product.name}\n• Pack size: ${product.packSize}\n• Quantity: ${qty}\n\nPlease share availability and delivery details.`;

  const inquiryMsg = `Hello VAAAV Natural! I have a qualified-practitioner inquiry:\n\n• Product: ${product.name} (${product.englishName ?? product.name})\n• Botanical: ${product.botanicalName}\n\nI understand this is an inquiry-only, restricted botanical. Please share sourcing, compliance, and supply details.`;

  const submitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSent(true);
  };

  return (
    <div className="space-y-4">
      {/* Restricted safety notice */}
      {product.restricted && (
        <div
          className="flex gap-3 rounded-2xl border border-amber-500/50 bg-amber-50 p-4 text-sm text-amber-900"
          role="alert"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />
          <div>
            <p className="font-semibold">Restricted botanical — Inquiry Only</p>
            <p className="mt-1 leading-relaxed">
              {product.safetyNote ??
                "Supplied only to qualified practitioners and verified industrial buyers, not for direct retail purchase."}
            </p>
            <p className="mt-1 text-xs text-amber-800">
              Sold for external / purified / regulated applications in
              accordance with applicable law. Not for self-medication.
            </p>
          </div>
        </div>
      )}

      {/* Quantity (normal products only) */}
      {!product.restricted && (
        <div>
          <label htmlFor="qty" className="mb-1.5 block text-sm font-medium text-forest-800">
            Quantity (packs / units)
          </label>
          <input
            id="qty"
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className="w-full rounded-lg border border-forest-200 bg-card px-4 py-2.5 text-forest-900 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
          />
        </div>
      )}

      {/* Restricted: single inquiry-only button */}
      {product.restricted ? (
        <a
          href={whatsappLink(inquiryMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-sm font-semibold text-cream-50 shadow transition hover:bg-forest-700"
        >
          <MessageCircle className="h-5 w-5 fill-current" aria-hidden />
          Inquiry Only / Qualified Practitioner
        </a>
      ) : (
        <>
          {/* Order via WhatsApp */}
          <a
            href={whatsappLink(orderMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:brightness-95"
          >
            <MessageCircle className="h-5 w-5 fill-current" aria-hidden />
            Order via WhatsApp
          </a>

          {/* Pay online */}
          <a
            href={siteConfig.razorpayLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3.5 text-sm font-semibold text-cream-50 shadow transition hover:bg-forest-600"
          >
            <CreditCard className="h-5 w-5" aria-hidden />
            Pay Online (Razorpay)
          </a>
        </>
      )}

      {/* Bulk quote */}
      <button
        onClick={() => setShowQuote(true)}
        className="flex w-full items-center justify-center gap-2 rounded-full border border-forest-700 px-6 py-3.5 text-sm font-semibold text-forest-800 transition hover:bg-forest-50"
      >
        <FileText className="h-5 w-5" aria-hidden />
        Request Bulk / Export Quote
      </button>

      {/* Quote drawer */}
      {showQuote && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Request bulk or export quote"
          onClick={() => setShowQuote(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl bg-card p-6 shadow-xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold text-forest-800">
                  Bulk / Export Quote
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  For: {product.name}
                </p>
              </div>
              <button
                onClick={() => setShowQuote(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-muted-foreground hover:bg-cream-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {quoteSent ? (
              <div className="py-10 text-center">
                <PackageCheck className="mx-auto h-12 w-12 text-success" aria-hidden />
                <p className="mt-4 font-medium text-forest-800">Request noted!</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Our export desk will reach out within 1 business day.
                  For faster service, message us on WhatsApp.
                </p>
                <a
                  href={whatsappLink(`Hello! I just requested a bulk quote for ${product.name} (${qty} units).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4 fill-current" aria-hidden /> Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={submitQuote} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="quote-email" className="mb-1 block text-sm font-medium">
                    Your email
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    className="w-full rounded-lg border border-forest-200 px-4 py-2.5 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="quote-msg" className="mb-1 block text-sm font-medium">
                    Volume, destination port & notes
                  </label>
                  <textarea
                    id="quote-msg"
                    rows={3}
                    value={quoteMsg}
                    onChange={(e) => setQuoteMsg(e.target.value)}
                    placeholder="e.g. 500 kg, CIF Jebel Ali, need COA…"
                    className="w-full rounded-lg border border-forest-200 px-4 py-2.5 outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-forest-700 py-3 text-sm font-semibold text-cream-50 transition hover:bg-forest-600"
                >
                  Send Quote Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {!product.inStock && (
        <p className="flex items-center justify-center gap-2 text-sm font-medium text-destructive">
          <XCircle className="h-4 w-4" aria-hidden /> Currently out of stock —
          join the waitlist on WhatsApp.
        </p>
      )}
    </div>
  );
}
