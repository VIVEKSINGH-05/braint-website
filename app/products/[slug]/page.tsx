import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.short} ${p.description}`,
    alternates: { canonical: `/products/${p.slug}` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    brand: { "@type": "Brand", name: SITE.name },
    ...(p.image && { image: SITE.url + p.image }),
  };
  return (
    <section className="mx-auto grid site-container items-center gap-10 px-5 py-16 md:grid-cols-2">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      {p.image ? (
        <img src={p.image} alt={p.name} className="rounded-xl" />
      ) : (
        <div
          role="img"
          aria-label={p.name}
          className="h-72 rounded-xl bg-gradient-to-br from-blue-200 to-orange-200"
        />
      )}
      <div>
        <h1 className="text-4xl font-extrabold text-navy">{p.name}</h1>
        <p className="my-4 text-mute">{p.description}</p>
        <ul className="mb-6 list-disc pl-5">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <Link
          href={`/enquiry?product=${encodeURIComponent(p.name)}`}
          className="inline-block rounded-md bg-brand px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Enquire about this machine
        </Link>
      </div>
    </section>
  );
}
