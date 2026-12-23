"use client";
import { useEffect, useState } from "react";
import { products } from "@/lib/products";

type Status = "idle" | "sending" | "done" | "error";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [product, setProduct] = useState("");
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    setProduct(
      new URLSearchParams(window.location.search).get("product") ?? "",
    );
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const attachment = (
      form.elements.namedItem("attachment") as HTMLInputElement
    ).files?.[0];
    if (attachment && attachment.size > 10 * 1024 * 1024) {
      setStatus("error");
      return;
    }
    try {
      const attachmentData = attachment
        ? await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve(String(reader.result).split(",")[1] ?? "");
            reader.onerror = reject;
            reader.readAsDataURL(attachment);
          })
        : undefined;
      const r = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          attachment: attachment
            ? {
                name: attachment.name,
                type: attachment.type,
                data: attachmentData,
              }
            : undefined,
        }),
      });
      setStatus(r.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done")
    return (
      <p className="enquiry-success" role="status">
        Thank you! We have received your inquiry and will contact you soon.
      </p>
    );

  return (
    <form onSubmit={submit} className="enquiry-form">
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />
      <label>
        Full Name <em>*</em>
        <span className="input-wrap">
          <i className="flex justify-center">
            <img src="/svg/about.svg" alt="" />
          </i>
          <input
            name="name"
            placeholder="Enter your name"
            required
            autoComplete="name"
          />
        </span>
      </label>
      <label>
        Company Name
        <span className="input-wrap">
          <i className="flex justify-center">
            <img src="/svg/factory.svg" alt="" />
          </i>
          <input
            name="company"
            placeholder="Enter company name"
            autoComplete="organization"
          />
        </span>
      </label>
      <label>
        Email Address <em>*</em>
        <span className="input-wrap">
          <i className="flex justify-center">
            <img src="/svg/inquiry.svg" alt="" />
          </i>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            required
            autoComplete="email"
          />
        </span>
      </label>
      <label>
        Phone Number <em>*</em>
        <span className="input-wrap">
          <i className="flex justify-center">
            <img src="/svg/contact.svg" alt="" />
          </i>
          <input
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            required
            autoComplete="tel"
          />
        </span>
      </label>
      <label>
        Product / Solution Interested In <em>*</em>
        <span className="input-wrap">
          <i className="flex justify-center">
            <img src="/svg/boxes.svg" alt="" />
          </i>
          <select
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            required
          >
            <option value="">Select product / solution</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option>Complete Packaging Line</option>
            <option>Customised Solution</option>
            <option>Other</option>
          </select>
        </span>
      </label>
      <label>
        Industry
        <span className="input-wrap">
          <i className="flex justify-center">
            <img src="/svg/factory.svg" alt="" />
          </i>
          <select name="industry" defaultValue="">
            <option value="">Select industry</option>
            {[
              "Food & Beverage",
              "Pharmaceuticals",
              "FMCG",
              "Personal Care",
              "Chemicals",
              "Industrial Products",
              "Other",
            ].map((industry) => (
              <option key={industry}>{industry}</option>
            ))}
          </select>
        </span>
      </label>
      <label className="requirement-field">
        Your Requirement <em>*</em>
        <span className="input-wrap textarea-wrap">
          <i className="flex justify-center">
            <img src="/svg/inquiry.svg" alt="" />
          </i>
          <textarea
            name="message"
            required
            placeholder="Share details like product, capacity, packaging format, or any specific requirement..."
            rows={3}
          />
        </span>
      </label>
      <div className="form-actions">
        <label className="upload-control">
          <span aria-hidden="true">
            <img src="/svg/downloads.svg" alt="" />
          </span>
          <span>
            <b>Attach File</b> (Optional)
            <small>{fileName || "PDF, DWG, JPG (Max. 10 MB)"}</small>
          </span>
          <input
            name="attachment"
            type="file"
            accept=".pdf,.dwg,.jpg,.jpeg,.png"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          />
        </label>
        <button disabled={status === "sending"}>
          {status === "sending" ? (
            "Sending…"
          ) : (
            <>
              Submit Inquiry <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </div>
      {status === "error" && (
        <p className="form-error" role="alert">
          Something went wrong. Please call or email us directly.
        </p>
      )}
      <p className="sr-only" aria-live="polite">
        {status === "sending" ? "Sending your inquiry" : ""}
      </p>
    </form>
  );
}
