import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet BRAINT Packaging Solutions and learn about our engineering-led approach to packaging machinery.",
  alternates: { canonical: "/about" },
};

function LineIcon({ kind }: { kind: "gear" | "factory" | "people" | "layers" | "quality" | "support" | "vision" | "mission" }) {
  const icon = { gear: "gear", factory: "factory", people: "clients", layers: "boxes", quality: "quality", support: "support", vision: "vision", mission: "mission" }[kind];

  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
      <img src={`/svg/${icon}.svg`} alt="" aria-hidden="true" className="h-full w-full object-contain" />
    </span>
  );
}

const pillars = [
  { icon: "gear" as const, title: "What We Do", text: "Design and manufacture end-to-end packaging machinery." },
  { icon: "factory" as const, title: "Our Approach", text: "Engineering-led, quality-focused and customer-centric solutions." },
  { icon: "people" as const, title: "Who We Serve", text: "A wide range of industries with tailored packaging needs." },
];

const capabilities = [
  { icon: "gear" as const, title: "Customised Solutions", text: "Tailored to your product and production needs" },
  { icon: "layers" as const, title: "Reliable Performance", text: "Consistent, efficient and long-lasting operation" },
  { icon: "quality" as const, title: "Quality Assurance", text: "Built around dependable engineering and careful checks" },
  { icon: "support" as const, title: "Dedicated Support", text: "From installation to ongoing service" },
];

export default function About() {
  return (
    <div className="overflow-hidden bg-[#f7faff] text-navy">
      <section className="relative isolate h-[clamp(280px,28.5vw,380px)] overflow-hidden bg-[#edf5ff] max-[700px]:h-[360px]">
        <img src="/coverImages/ModernBraintPackaging.png" alt="BRAINT Packaging Solutions facility" className="absolute inset-y-0 right-0 h-full w-full object-cover object-center lg:w-[64%] lg:object-[center_48%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f7faff] via-[#f7faff]/95 to-[#f7faff]/10 lg:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-[#f7faff] via-[#f7faff]/95 to-transparent lg:block" />
        <div className="relative mx-auto flex h-full site-container max-w-7xl items-center px-5 py-8 sm:px-8">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wide"><span className="h-1 w-8 rounded-full bg-brand" />Our Story</div>
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">From a Focused Beginning to a <span className="text-brand">Trusted Partner</span></h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-700 sm:text-lg">BRAINT Packaging Solutions brings together practical engineering and a clear focus on dependable packaging machinery for modern manufacturing.</p>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 right-[39%] hidden h-2 w-36 -skew-x-45 bg-brand lg:block" />
      </section>

      <section className="relative bg-white/80">
        <div className="mx-auto grid max-w-7xl divide-y divide-slate-200 px-5 py-7 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:py-9">
          {pillars.map((item) => <article key={item.title} className="flex items-center gap-5 py-5 md:px-6 md:py-2 first:md:pl-0 last:md:pr-0"><span className="text-navy"><LineIcon kind={item.icon} /></span><div><h2 className="text-xl font-bold tracking-tight">{item.title}</h2><p className="mt-1 text-sm leading-snug text-slate-700 sm:text-base">{item.text}</p></div></article>)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-9 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12 lg:py-16">
        <div className="relative overflow-hidden rounded-2xl shadow-sm"><img src="/coverImages/waldemar-brandt.jpg" alt="Bottles moving through an automated packaging line" className="h-[300px] w-full object-cover sm:h-[390px]" /><span className="absolute bottom-0 right-0 h-3 w-28 -skew-x-45 bg-brand" /></div>
        <div>
          <div className="mb-2 flex items-center gap-3 text-sm font-bold"><span className="h-1 w-8 rounded-full bg-brand" />Our Capabilities</div>
          <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Built on Engineering, Quality and <span className="text-brand">Innovation</span></h2>
          <div className="mt-7 grid gap-x-5 sm:grid-cols-2">
            {capabilities.map((item) => <article key={item.title} className="flex gap-4 border-b border-slate-200 py-5 first:pt-0 sm:nth-[n+3]:border-b-0"><span className="text-navy"><LineIcon kind={item.icon} /></span><div><h3 className="font-bold leading-snug">{item.title}</h3><p className="mt-1 text-sm leading-snug text-slate-700">{item.text}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="mx-auto grid max-w-7xl gap-7 rounded-3xl bg-gradient-to-br from-[#174d76] to-[#08284d] px-6 py-9 text-white shadow-lg sm:px-10 lg:grid-cols-2 lg:gap-10 lg:px-14 lg:py-12">
          <article className="flex gap-5 border-b border-white/30 pb-7 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10"><span className="pt-1 text-brand"><LineIcon kind="vision" /></span><div><h2 className="text-2xl font-extrabold">Our Vision</h2><p className="mt-2 text-white/90">To be a leading packaging solutions provider known for innovation, quality and lasting customer partnerships.</p></div></article>
          <article className="flex gap-5 lg:pl-1"><span className="pt-1 text-brand"><LineIcon kind="mission" /></span><div><h2 className="text-2xl font-extrabold">Our Mission</h2><p className="mt-2 text-white/90">To engineer reliable and efficient packaging solutions that help businesses improve productivity and create greater value.</p></div></article>
        </div>
      </section>
    </div>
  );
}
