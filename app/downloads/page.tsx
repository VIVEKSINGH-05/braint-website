import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Company Catalogue",
  description:
    "Explore the BRAINT Packaging Solutions company catalogue and our packaging machinery solutions.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <section className="mx-auto site-container px-5 py-12 sm:py-16">
      <div className="rounded-2xl bg-navy px-6 py-10 text-white sm:px-10 sm:py-14">
        <p className="mb-3 text-sm font-bold uppercase tracking-[.18em] text-orange-300">
          BRAINT Packaging Solutions
        </p>
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Company Catalogue
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
          Explore our packaging machinery and solutions, designed to help
          businesses pack smarter, faster and more efficiently.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/enquiry"
            className="inline-flex rounded-lg bg-brand px-5 py-3 font-bold text-white transition hover:brightness-110"
          >
            Discuss your requirements
          </Link>
          <a
            href="/coverImages/Braint%20Packaging%20Solutions%20-%20GST%20Details.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-lg border border-white/70 px-5 py-3 font-bold text-white transition hover:bg-white/10"
          >
            View Company Catalogue
          </a>
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-brand">
              Our solutions
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
              Packaging Machinery
            </h2>
          </div>
          <span className="text-sm text-mute">Product catalogue</span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {products.map((product) => (
            <article
              key={product.slug}
              className="rounded-xl border border-line bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-navy">{product.name}</h3>
              <p className="mt-2 font-medium text-slate-700">{product.short}</p>
              <p className="mt-3 leading-relaxed text-mute">
                {product.description}
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-bold text-brand">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={`/products/${product.slug}`}
                className="mt-6 inline-flex font-bold text-navy underline decoration-brand underline-offset-4 hover:text-brand"
              >
                View product details
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
