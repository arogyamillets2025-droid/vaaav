"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/src/data/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(
        "Hello VAAAV Natural! I have a question about your products."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <MessageCircle className="h-7 w-7 fill-current" aria-hidden />
      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-[#25D366]" />
      </span>
    </a>
  );
}
