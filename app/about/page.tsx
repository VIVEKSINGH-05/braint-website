import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "BRAINT Packaging Solutions: trusted manufacturer of high-quality packaging machinery.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-extrabold text-navy">
        Built on Precision.{" "}
        <span className="text-brand">Driven by Possibilities.</span>
      </h1>
      <p className="my-5 text-mute">
        BRAINT Packaging Solutions is a trusted manufacturer of high-quality
        packaging machinery, committed to innovation, reliability and customer
        success.
      </p>
      <p>
        Write your company story, team, factory details and certifications here.
      </p>
    </section>
  );
}
