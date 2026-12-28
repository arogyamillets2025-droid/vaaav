import Link from "next/link";
import Image from "next/image";
import { PackageCheck, ShieldAlert } from "lucide-react";
import type { Product } from "@/src/data/products";

interface Props {
  product: Product;
  currency: "INR" | "USD";
}

export default function ProductCard({ product, currency }: Props) {
  const isRestricted = Boolean(product.safetyNote);
  const price = currency === "INR" ? product.priceINR : product.priceUSD;
  const formattedPrice =
    price === 0
      ? "Inquiry Only"
      : currency === "INR"
      ? `₹${price.toLocaleString("en-IN")}`
      : `$${price.toFixed(2)}`;

  const imageAlt = `${product.name}${product.botanicalName ? ` - ${product.botanicalName}` : ""}`;
  const subCategoryLabel = product.subCategory.replace(/-/g, " ");

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
        <Image
          src={product.imageUrl}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-forest-900/85 px-2.5 py-1 text-[11px] font-medium capitalize text-cream-50 backdrop-blur">
          {product.category === "medicinal" ? "Forest & Medicinal" : "Food Crop"}
        </span>
        {!product.inStock && (
          <span className="absolute right-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-[11px] font-medium text-destructive-foreground">
            Out of stock
          </span>
        )}
        {isRestricted && product.inStock && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-amber-950">
            <ShieldAlert className="h-3 w-3" aria-hidden /> Inquiry Only
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-earth-600">
          {subCategoryLabel}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-semibold text-forest-800 group-hover:text-forest-600">
          {product.name}
        </h3>
        {product.nameEnglish && (
          <p className="text-xs text-muted-foreground">{product.nameEnglish}</p>
        )}
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="font-display text-xl font-bold text-forest-800">
              {formattedPrice}
            </p>
            <p className="text-xs text-muted-foreground">
              {currency === "INR" ? "incl. GST" : "FOB India"} · {product.packSize.split(";")[0].trim()}
            </p>
          </div>
          {isRestricted ? (
            <span className="text-xs font-semibold text-amber-700">Inquiry only</span>
          ) : (
            product.inStock && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                <PackageCheck className="h-3.5 w-3.5" aria-hidden /> In stock
              </span>
            )
          )}
        </div>
      </div>
    </Link>
  );
}
