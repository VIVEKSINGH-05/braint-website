import Link from "next/link";
export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex site-container flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-3 sm:px-7 lg:flex-nowrap lg:py-4">
        <Link
          href="/"
          aria-label="BRAINT Packaging Solutions home"
          className="flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-[.14em] text-navy"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-navy text-[1.4rem] italic leading-none text-brand"
          >
            B
          </span>
          <span className="leading-none">
            BRAINT
            <small className="mt-1.5 block text-[.48rem] tracking-[.26em] text-navy">
              PACKAGING <span className="text-brand">SOLUTIONS</span>
            </small>
          </span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full items-center justify-center gap-5 text-[.83rem] font-medium text-slate-800 sm:gap-8 lg:order-none lg:w-auto lg:flex-1"
        >
          <Link
            href="/"
            className="relative py-2 text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-brand"
          >
            Home
          </Link>
          <details className="relative">
            <summary className="cursor-pointer list-none py-2 hover:text-brand">
              Products{" "}
              <span
                aria-hidden="true"
                className="ml-1 inline-block rotate-45 border-b border-r border-current p-[2px] align-[3px]"
              />
            </summary>
            <div className="absolute left-0 top-full z-20 min-w-44 rounded-md border border-line bg-white p-2 shadow-lg">
              <Link
                href="/products"
                className="block rounded px-3 py-2 hover:bg-soft hover:text-brand"
              >
                All Products
              </Link>
            </div>
          </details>
          <details className="relative">
            <summary className="cursor-pointer list-none py-2 hover:text-brand">
              Solutions{" "}
              <span
                aria-hidden="true"
                className="ml-1 inline-block rotate-45 border-b border-r border-current p-[2px] align-[3px]"
              />
            </summary>
            <div className="absolute left-0 top-full z-20 min-w-44 rounded-md border border-line bg-white p-2 shadow-lg">
              <Link
                href="/#industries"
                className="block rounded px-3 py-2 hover:bg-soft hover:text-brand"
              >
                Industries
              </Link>
              <Link
                href="/#solutions"
                className="block rounded px-3 py-2 hover:bg-soft hover:text-brand"
              >
                Packaging Solutions
              </Link>
            </div>
          </details>
          <Link href="/enquiry" className="py-2 hover:text-brand">
            Inquiry
          </Link>
          <Link href="/about" className="py-2 hover:text-brand">
            About Us
          </Link>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-5 text-navy lg:ml-0">
          <img
            src="/svg/menu.svg"
            alt=""
            aria-hidden="true"
            className="h-6 w-6"
          />
        </div>
      </div>
    </header>
  );
}
