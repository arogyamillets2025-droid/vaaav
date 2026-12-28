import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-wide flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-6xl font-bold text-forest-300">404</p>
      <h1 className="mt-4 text-3xl text-forest-800">Page Not Found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist — it may have
        moved, or the product link may be outdated.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-forest-700 px-7 py-3 text-sm font-semibold text-cream-50 transition hover:bg-forest-600"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="rounded-full border border-forest-700 px-7 py-3 text-sm font-semibold text-forest-800 transition hover:bg-forest-50"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
