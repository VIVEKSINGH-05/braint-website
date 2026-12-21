const industries = [
  {
    name: "Food & Beverage",
    description: "Safe, efficient and hygienic packaging solutions.",
    image: "/images/industryImg1.png",
    alt: "Bottled beverages and packaged food",
    icon: "bottle",
  },
  {
    name: "Pharmaceuticals",
    description: "Reliable packaging for healthier tomorrows.",
    image: "/images/industryImg2.png",
    alt: "Pharmaceutical capsules",
    icon: "capsule",
  },
  {
    name: "FMCG",
    description: "Flexible and high-speed packaging solutions.",
    image: "/images/industryImg3.png",
    alt: "Packaged consumer goods",
    icon: "cart",
  },
  {
    name: "Personal Care",
    description: "Precision packaging for everyday essentials.",
    image: "/images/industryImg4.png",
    alt: "Personal care bottles and products",
    icon: "care",
  },
  {
    name: "Industrial Products",
    description: "Durable packaging for industrial applications.",
    image: "/images/industryImg5.png",
    alt: "Industrial metal components",
    icon: "gear",
  },
];

function IndustryIcon({ type }: { type: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-12 w-12 shrink-0 text-brand"
    >
      {type === "bottle" && (
        <>
          <path
            {...common}
            d="M9 5h5v4l2 3v14H7V12l2-3zM20 8h5v3l2 3v12h-8V14l1-3z"
          />
          <path {...common} d="M8 16h7m5 2h7" />
        </>
      )}
      {type === "capsule" && (
        <>
          <path
            {...common}
            d="M7.5 21.5a6.4 6.4 0 0 1 0-9l5-5a6.4 6.4 0 0 1 9 9l-5 5a6.4 6.4 0 0 1-9 0Z"
          />
          <path {...common} d="m12 12 8 8" />
        </>
      )}
      {type === "cart" && (
        <>
          <path {...common} d="M4 6h3l3 14h14l3-10H8" />
          <circle {...common} cx="11" cy="25" r="2" />
          <circle {...common} cx="22" cy="25" r="2" />
        </>
      )}
      {type === "care" && (
        <>
          <path {...common} d="M12 4h8v4l3 3v15H9V11l3-3z" />
          <path {...common} d="M13 16h6m-3-3v6" />
        </>
      )}
      {type === "gear" && (
        <g transform="scale(0.6667)">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 4h8l2 6 5 2 5-2 4 7-4 5v5l4 5-4 7-6-2-5 2-2 6h-8l-2-6-5-2-5 2-4-7 4-5v-5l-4-5 4-7 6 2 5-2z" />
            <circle cx="24" cy="24" r="7" />
          </g>
        </g>
      )}
    </svg>
  );
}

export default function IndustriesSection() {
  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto site-container px-5">
        <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-brand">
              INDUSTRIES WE SERVE
            </p>
            <h2 className="max-w-xl text-3xl font-extrabold leading-tight text-navy md:text-4xl">
              Trusted Packaging Solutions Across Key Industries
            </h2>
          </div>
          <p className="max-w-md text-sm text-mute">
            Our packaging machines are designed to meet the unique requirements
            of different industries, delivering reliable, efficient and
            future-ready solutions.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {industries.map((industry) => (
            <article
              key={industry.name}
              className="group min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="h-32 overflow-hidden bg-slate-100 sm:h-36">
                <img
                  src={industry.image}
                  alt={industry.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex gap-3 p-4">
                <IndustryIcon type={industry.icon} />
                <div>
                  <h3 className="text-sm font-bold leading-snug text-navy">
                    {industry.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-mute">
                    {industry.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
