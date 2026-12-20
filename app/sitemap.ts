import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/products", "/about", "/enquiry"].map((p) => ({
    url: SITE.url + p,
  }));
  return [
    ...pages,
    ...products.map((p) => ({ url: `${SITE.url}/products/${p.slug}` })),
  ];
}
