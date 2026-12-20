import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-md">
      {p.image ? (
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-44 w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={p.name}
          className="h-44 bg-gradient-to-br from-blue-200 to-orange-200"
        />
      )}
      <div className="p-4">
        <h3 className="font-bold text-navy">
          <Link href={`/products/${p.slug}`}>{p.name}</Link>
        </h3>
        <p className="mt-1 text-sm text-mute">{p.short}</p>
      </div>
    </article>
  );
}
