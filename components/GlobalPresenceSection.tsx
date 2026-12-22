import Link from "next/link";

export default function GlobalPresenceSection() {
  return (
    <section className="relative isolate overflow-hidden bg-deep py-14 text-white md:py-16">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img
          src="/images/GlobalNetwork.png"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/90 to-deep/30" />
      </div>
      <div className="mx-auto grid site-container gap-9 px-5 md:grid-cols-[1fr_1.15fr] md:items-end">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.2em] text-brand">
            A GLOBAL PRESENCE
          </p>
          <h2 className="max-w-lg text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Delivering Packaging Solutions Worldwide
          </h2>
          <p className="my-4 max-w-lg text-sm text-blue-100">
            From India to global markets, BRAINT Packaging Solutions supports
            businesses with reliable packaging machinery and dedicated service.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-3 rounded-md border border-white/70 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-navy"
          >
            Our Global Presence{" "}
            <img
              src="/svg/arrow.svg"
              alt=""
              aria-hidden="true"
              className="h-5 w-5 brightness-0 invert"
            />
          </Link>
        </div>
        <div className="grid grid-cols-3 divide-x divide-brand/70 border-y border-white/20 py-5 text-center">
          <div className="px-2">
            <p className="text-lg font-bold text-white sm:text-2xl">India</p>
            <p className="mt-1 text-xs text-blue-100">Based in</p>
          </div>
          <div className="px-2">
            <p className="text-lg font-bold text-white sm:text-2xl">Global</p>
            <p className="mt-1 text-xs text-blue-100">Reach</p>
          </div>
          <div className="px-2">
            <p className="text-lg font-bold text-white sm:text-2xl">Reliable</p>
            <p className="mt-1 text-xs text-blue-100">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
