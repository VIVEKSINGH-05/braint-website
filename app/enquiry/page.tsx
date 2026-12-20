import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Enquiry & Quote",
  description:
    "Tell us your packaging requirement and get a quote from BRAINT Packaging Solutions.",
  alternates: { canonical: "/enquiry" },
};

export default function Enquiry() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-extrabold text-navy">
        Let&apos;s find the right solution for you
      </h1>
      <p className="mb-8 mt-3 text-mute">
        Fill in the form and our team will contact you shortly.
      </p>
      <EnquiryForm />
    </section>
  );
}
