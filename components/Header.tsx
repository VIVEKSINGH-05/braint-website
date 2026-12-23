"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const groups = [
  {
    title: "Products",
    subtitle: "Our Packaging Machines",
    icon: "products",
    href: "/products",
    links: [
      "P Form Loader",
      "RFC Filling Machine",
      "Sticker Labelling Machine",
      "Shrink Wrap Machine",
      "Liquid Filling Machines",
      "Powder Filling Machines",
      "Multi-Track Machines",
      "Complete Packaging Lines",
      "View All Products",
    ],
    cta: "Explore Our Products",
  },
  {
    title: "Solutions",
    subtitle: "Tailored for Your Business",
    icon: "solutions",
    href: "/#solutions",
    links: [
      "Primary Packaging",
      "Secondary Packaging",
      "Complete Packaging Lines",
      "Customised Solutions",
      "Automation & Integration",
      "Turnkey Projects",
    ],
    cta: "Find the Right Solution for You",
  },
  {
    title: "Industries",
    subtitle: "Sectors We Serve",
    icon: "industries",
    href: "/#industries",
    links: [
      "FMCG",
      "Food & Beverage",
      "Pharmaceuticals",
      "Personal Care",
      "Chemicals",
      "Industrial Products",
    ],
    cta: "Explore Industries",
  },
];

const quickLinks = [
  {
    title: "Inquiry",
    detail: "Get in touch with us",
    icon: "inquiry",
    href: "/enquiry",
  },
  {
    title: "About Us",
    detail: "Our story, vision and values",
    icon: "about",
    href: "/about",
  },
  {
    title: "Career",
    detail: "Join our growing team",
    icon: "career",
    href: "/about",
  },
  {
    title: "Blog",
    detail: "Insights, news and updates",
    icon: "blog",
    href: "/about",
  },
  {
    title: "Downloads",
    detail: "Brochures, catalogues & resources",
    icon: "downloads",
    href: "/products",
  },
  {
    title: "Contact Us",
    detail: "We're here to help",
    icon: "contact",
    href: "/enquiry",
  },
];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <img
      src={`/svg/${name}.svg`}
      alt=""
      aria-hidden="true"
      className={className}
    />
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const navLinkClass = (active: boolean) =>
    `relative py-3 ${active ? "text-navy after:absolute after:inset-x-0 after:bottom-1 after:h-[2px] after:bg-brand" : "hover:text-brand"}`;
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-20 site-container items-center justify-between gap-5 px-5 sm:px-7">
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
          className="hidden flex-1 items-center justify-center gap-7 text-sm font-medium text-slate-800 lg:flex xl:gap-11"
        >
          <Link href="/" className={navLinkClass(pathname === "/")}>
            Home
          </Link>
          <Link
            href="/products"
            className={navLinkClass(pathname.startsWith("/products"))}
          >
            Products
          </Link>
          <Link href="/#solutions" className="py-3 hover:text-brand">
            Solutions
          </Link>
          <Link
            href="/enquiry"
            className={navLinkClass(pathname.startsWith("/enquiry"))}
          >
            Inquiry
          </Link>
          <Link
            href="/about"
            className={navLinkClass(pathname.startsWith("/about"))}
          >
            About Us
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-4 text-navy">
          {/* <button
            aria-label="Search"
            className="hidden rounded-md p-2 hover:bg-soft sm:block"
          >
            <Icon name="search" className="h-6 w-6" />
          </button> */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mega-menu"
            className={`rounded-lg p-3 transition-colors ${open ? "bg-navy text-white" : "bg-soft hover:bg-line"}`}
          >
            {open ? (
              <span className="block h-6 w-6 text-2xl leading-5">×</span>
            ) : (
              <Icon name="menu" className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <button
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 bottom-0 top-20 z-20 bg-navy/20"
        />
      )}
      <div
        ref={menuRef}
        id="mega-menu"
        aria-hidden={!open}
        className={`absolute left-0 right-0 top-full z-40 mx-auto max-h-[calc(100vh-5rem)] site-container overflow-y-auto px-3 pb-3 transition-all duration-200 sm:px-5 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        <div className="grid gap-0 rounded-b-xl border border-line bg-white p-3 shadow-2xl sm:p-5 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1.05fr_0.95fr] xl:p-3">
          {groups.map((group) => (
            <section
              key={group.title}
              className="border-b border-line px-3 py-4 md:border-r md:px-5 xl:border-b-0 xl:py-3"
            >
              <Link
                href={group.href}
                onClick={() => setOpen(false)}
                className="mb-3 flex items-center gap-3"
              >
                <Icon name={group.icon} className="h-8 w-8" />
                <span>
                  <b className="block text-lg leading-tight text-deep">
                    {group.title}
                  </b>
                  <small className="text-mute">{group.subtitle}</small>
                </span>
              </Link>
              <div className="mb-3 h-0.5 w-6 bg-brand" />
              <ul>
                {group.links.map((label, index) => (
                  <li
                    key={label}
                    className="border-b border-line/80 last:border-0"
                  >
                    <Link
                      href={group.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-2 py-2 text-sm text-slate-800 hover:text-brand"
                    >
                      <span>{label}</span>
                      <span
                        aria-hidden="true"
                        className="rotate-[-45deg] border-b border-r border-current p-[3px]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={group.href}
                onClick={() => setOpen(false)}
                className="mt-3 flex min-h-16 items-center justify-between gap-3 rounded-lg border border-orange-200 bg-orange-50/50 px-3 py-2 font-semibold text-navy hover:bg-orange-50"
              >
                <span className="flex items-center gap-3">
                  <Icon name={group.icon} className="h-8 w-8" />
                  <span className="text-sm">{group.cta}</span>
                </span>
                <Icon name="arrow" className="h-5 w-5" />
              </Link>
            </section>
          ))}

          <section className="px-3 py-2 md:col-span-2 md:grid md:grid-cols-2 md:gap-x-5 xl:col-span-1 xl:block xl:px-5 xl:py-3">
            {quickLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-line py-3 last:border-0 hover:text-brand"
              >
                <Icon name={item.icon} className="h-7 w-7 shrink-0" />
                <span className="min-w-0 flex-1">
                  <b className="block text-sm text-deep">{item.title}</b>
                  <small className="block text-xs leading-snug text-mute">
                    {item.detail}
                  </small>
                </span>
                <span
                  aria-hidden="true"
                  className="rotate-[-45deg] border-b border-r border-current p-[3px]"
                />
              </Link>
            ))}
          </section>

          <Link
            href="/products"
            onClick={() => setOpen(false)}
            className="group relative mt-3 min-h-60 overflow-hidden rounded-lg bg-navy xl:mt-0"
          >
            <img
              src="/coverImages/homepagebgimage.avif"
              alt="Packaging machinery in production"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-deep/90" />
            <div className="relative p-5 text-sm font-semibold tracking-[.16em] text-deep">
              ENGINEERING
              <br />
              EFFICIENCY
              <br />
              TOGETHER
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-deep/90 p-4 text-white">
              <span className="max-w-48 leading-snug">
                Reliable Packaging Solutions for a Smarter Tomorrow.
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-xl">
                →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
