import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import IndustriesSection from "@/components/IndustriesSection";
import GlobalPresenceSection from "@/components/GlobalPresenceSection";

const stats = [
  { value: "5+", label: "Years of Experience", icon: "medal" },
  { value: "50+", label: "Happy Clients", icon: "clients" },
  { value: "Reliable", label: "Support and Services", icon: "support" },
  { value: "End-to-End", label: "Packaging Solution", icon: "boxes" },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[500px] items-center overflow-hidden bg-slate-100 py-16">
        <div className="absolute inset-0 -z-10 bg-blue-200" aria-hidden="true">
          <img
            src="/coverImages/homebg2.avif"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/10 md:from-white/85 md:via-white/70 md:to-transparent" />
        </div>
        <div className="mx-auto w-full site-container px-5">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-semibold text-brand">
              ENGINEERING EFFICIENT PACKAGING
            </p>
            <h1 className="text-4xl font-extrabold leading-tight text-navy md:text-5xl">
              Packaging Solutions for a{" "}
              <span className="text-brand">Smarter Tomorrow</span>
            </h1>
            <p className="my-5 max-w-prose text-mute">
              BRAINT designs and manufactures high-performance packaging
              machinery to help businesses pack smarter, faster and more
              efficiently.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/enquiry"
                className="flex gap-2 items-center rounded-md bg-brand px-6 py-3 font-semibold text-white hover:opacity-90"
              >
                Get a Quote
                <img
                  src="/svg/arrow.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 brightness-0 invert"
                />
              </Link>
              <Link
                href="/products"
                className="rounded-md border-2 border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white"
              >
                View Machines
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft py-6">
        <ul className="mx-auto grid site-container grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map(({ value, label, icon }) => (
            <li
              key={value}
              className={`flex items-center justify-center gap-3 ${icon === "medal" ? "" : "border-l-2 border-brand pl-4"}`}
            >
              <img
                src={`/svg/${icon}.svg`}
                alt=""
                aria-hidden="true"
                className={`shrink-0 ${icon === "medal" ? "h-16 w-16" : "h-12 w-12"}`}
              />
              <div>
                <b className="block text-xl text-navy">{value}</b>
                <span className="text-sm text-mute">{label}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <IndustriesSection />
      <GlobalPresenceSection />

      <section className="py-16">
        <div className="mx-auto site-container px-5">
          <h2 className="text-3xl font-extrabold text-navy">
            Our Packaging Machines
          </h2>
          <p className="mb-8 mt-2 text-mute">Engineered for performance.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* <section className="bg-navy py-16 text-white">
        <div className="mx-auto site-container px-5">
          <h2 className="text-3xl font-extrabold">
            Engineered for Efficiency.{" "}
            <span className="text-brand">Built for Your Growth.</span>
          </h2>
          <p className="my-4 max-w-prose text-blue-100">
            From concept to completion, we deliver packaging solutions that
            raise productivity and cut operating costs.
          </p>
          <Link
            href="/enquiry"
            className="inline-block rounded-md bg-brand px-6 py-3 font-semibold hover:opacity-90"
          >
            Request a Callback
          </Link>
        </div>
      </section> */}
    </>
  );
}
