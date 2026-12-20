"use client";
import { useState, useEffect } from "react";
import { products } from "@/lib/products";

type Status = "idle" | "sending" | "done" | "error";
const field = "mt-1 w-full rounded-md border border-slate-300 p-3 font-normal";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [product, setProduct] = useState("");

  useEffect(() => {
    setProduct(
      new URLSearchParams(window.location.search).get("product") ?? "",
    );
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(r.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done")
    return (
      <p className="rounded-lg bg-green-100 p-5">
        Thank you! We have received your enquiry and will contact you soon.
      </p>
    );

  return (
    <form onSubmit={submit} className="grid gap-4 text-sm font-semibold">
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />
      <label>
        Name
        <input name="name" required className={field} />
      </label>
      <label>
        Company
        <input name="company" className={field} />
      </label>
      <label>
        Email
        <input name="email" type="email" required className={field} />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" className={field} />
      </label>
      <label>
        Machine
        <select
          name="product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className={field}
        >
          <option value="">Not sure yet</option>
          {products.map((p) => (
            <option key={p.slug}>{p.name}</option>
          ))}
        </select>
      </label>
      <label>
        Your requirement
        <textarea name="message" rows={5} required className={field} />
      </label>
      <button
        disabled={status === "sending"}
        className="rounded-md bg-brand px-6 py-3 text-base font-semibold text-white hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" && (
        <p className="text-red-700">
          Something went wrong. Please call or email us directly.
        </p>
      )}
    </form>
  );
}
