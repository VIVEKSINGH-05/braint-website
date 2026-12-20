import Link from "next/link";
import { SITE } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex site-container flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-[.14em] text-navy"
        >
          BRAINT
          <small className="block text-[.55rem] tracking-[.3em] text-brand">
            PACKAGING SOLUTIONS
          </small>
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <Link href="/products" className="hover:text-brand">
            Products
          </Link>
          <Link href="/about" className="hover:text-brand">
            About Us
          </Link>
          <Link
            href="/enquiry"
            className="rounded-md bg-brand px-4 py-2 text-white hover:opacity-90"
          >
            Enquiry
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-deep pt-14 pb-6 text-sm text-blue-100 sm:pt-16">
      <div className="mx-auto site-container px-5">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_1fr_1fr_1.15fr] lg:gap-12">
          <div>
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-[.14em] text-white"
            >
              BRAINT
            </Link>
            <p className="mt-5 max-w-[44ch] text-blue-100/90">
              Engineering efficient packaging solutions to help businesses pack
              smarter, faster and more sustainably.
            </p>
          </div>

          <FooterColumn title="Quick Links">
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/products">Products</FooterLink>
            <FooterLink href="/solutions">Solutions</FooterLink>
            <FooterLink href="/enquiry">Inquiry</FooterLink>
            <FooterLink href="/about">About Us</FooterLink>
          </FooterColumn>

          <FooterColumn title="Our Products">
            <FooterLink href="/products">P Form Loader</FooterLink>
            <FooterLink href="/products">RFC Filling Machine</FooterLink>
            <FooterLink href="/products">Sticker Labelling</FooterLink>
            <FooterLink href="/products">Shrink Wrap Machine</FooterLink>
          </FooterColumn>

          <FooterColumn title="Support">
            <FooterLink href="/downloads">Downloads</FooterLink>
            <FooterLink href="/careers">Careers</FooterLink>
            <FooterLink href="/enquiry">Contact Us</FooterLink>
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink href="/terms">Terms &amp; Conditions</FooterLink>
          </FooterColumn>

          <div>
            <h2 className="text-lg font-bold text-white">Subscribe</h2>
            <p className="mt-5 max-w-[44ch] text-blue-100/90">
              Get the latest updates and insights.
            </p>
            <form
              className="mt-8 flex h-14 overflow-hidden rounded-lg bg-white"
              // onSubmit={(event) => event.preventDefault()}     //the footer’s <form> in a Server Component. In Next.js, event handlers such as onSubmit can only be passed from Client Components.
            >
              <label className="sr-only" htmlFor="footer-email">
                Your email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 px-4 text-base text-slate-800 outline-none placeholder:text-slate-500"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex w-16 shrink-0 items-center justify-center bg-brand text-2xl text-white transition hover:brightness-110"
              >
                →
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-blue-200/15 pt-6 text-blue-100/90 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} BRAINT Packaging Solutions. All rights
            reserved.
          </p>
          <p>Engineered for a Smarter Tomorrow | Made in India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <ul className="mt-3 space-y-2.5 text-blue-100/90">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
