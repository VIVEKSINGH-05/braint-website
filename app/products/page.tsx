import type { Metadata } from "next";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Packaging Machines",
  description:
    "Explore BRAINT packaging machines: P Form Loader, RFC Filling, Sticker Labelling and Shrink Wrap.",
  alternates: { canonical: "/products" },
};

export default function Products() {
  return (
    <section className="mx-auto site-container px-5 py-16">
      <h1 className="mb-8 text-4xl font-extrabold text-navy">
        Our Packaging Machines
      </h1>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
