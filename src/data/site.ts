export const siteConfig = {
  name: "VAAAV Natural (FPCL)",
  legalName: "VAAAV Natural Farmer Producer Company Limited",
  domain: "https://vaaavnaturalfpcl.com",
  tagline: "India's forests & farms, delivered authentically",
  description:
    "VAAAV Natural (Farmer Producer Company Limited) supplies authentic Indian forest & medicinal products and natural food crops to buyers worldwide. Buy online, order via WhatsApp, or visit us in India.",
  email: "connect@vaaavnaturalfpcl.com",
  phone: "+91 90000 00000",
  whatsappNumber: "919000000000",
  address:
    "VAAAV Natural FPCL, Central India (exact location & maps placeholder)",
  razorpayLink: "https://rzp.io/l/your-payment-link", // placeholder
  calendlyLink: "https://cal.com/your-booking-link", // placeholder
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const legalName = siteConfig.legalName;
