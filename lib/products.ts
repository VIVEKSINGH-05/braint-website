export type Product = {
  slug: string;
  name: string;
  short: string;
  image: string;
  description: string;
  features: string[];
};
// TO ADD A NEW PRODUCT: copy one block below, change the values, save the photo in /public/images/
// and set image: '/images/yourfile.webp'. The page /products/<slug> and its sitemap entry are created automatically.
export const products: Product[] = [
  {
    slug: "p-form-loader",
    name: "P Form Loader",
    short: "Efficient and versatile pouch packaging solutions.",
    image: "",
    description:
      "The P Form Loader loads and forms pouches quickly and consistently, reducing manual work on your packaging line.",
    features: [
      "High-speed operation",
      "Stainless steel body",
      "Easy changeover",
      "Low maintenance",
    ],
  },
  {
    slug: "rfc-filling-machine",
    name: "RFC Filling Machine",
    short: "Accurate and high-speed rotary filling solutions.",
    image: "",
    description:
      "A rotary filling machine for accurate, clean filling of bottles for food, beverage and personal care products.",
    features: [
      "Accurate fill volume",
      "Hygienic design",
      "Touch-screen control",
      "Suits many bottle sizes",
    ],
  },
  {
    slug: "sticker-labelling-machine",
    name: "Sticker Labelling Machine",
    short: "Consistent and high-precision labelling.",
    image: "",
    description:
      "Applies sticker labels precisely on round and flat containers at production speed.",
    features: [
      "Precise label placement",
      "Adjustable speed",
      "Quick setup",
      "Compact footprint",
    ],
  },
  {
    slug: "shrink-wrap-machine",
    name: "Shrink Wrap Machine",
    short: "Secure and efficient secondary packaging.",
    image: "",
    description:
      "Wraps and shrinks film around products and bundles for secure, professional secondary packaging.",
    features: [
      "Uniform shrink",
      "Energy efficient",
      "Safe operation",
      "Durable build",
    ],
  },
];
