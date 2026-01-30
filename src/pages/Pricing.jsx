import AppImage from "../components/AppImage.jsx";

const pricingPlans = [
  {
    name: "Express Detail",
    price: "$79",
    perks: ["Exterior wash", "Interior vacuum", "Tire shine", "Glass clean"],
  },
  {
    name: "Signature Detail",
    price: "$189",
    perks: [
      "Full interior detail",
      "Paint decontamination",
      "Wax protection",
      "Trim restoration",
    ],
    featured: true,
  },
  {
    name: "Ceramic Elite",
    price: "$399",
    perks: [
      "Multi-stage polish",
      "Ceramic coating",
      "Wheel protection",
      "Leather conditioning",
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 lg:pt-14">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1400&auto=format&fit=crop"
              alt="Pricing hero"
              className="h-[320px] w-full object-cover opacity-90 md:h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-transparent" />
            <div className="absolute right-6 top-6 text-xs uppercase tracking-[0.3em] text-mist">
              Home / Pricing
            </div>
            <div className="absolute bottom-6 left-6 rounded-[22px] border border-white/10 bg-night/90 px-6 py-5">
              <p className="text-sm uppercase tracking-[0.35em] text-ember/70">
                Pricing
              </p>
              <h1 className="mt-2 font-display text-3xl md:text-4xl">
                Luxury Care Packages
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-night/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="section-subtitle">Plans</p>
              <h2 className="section-title">Tailored to Your Vehicle</h2>
            </div>
            <p className="max-w-md text-sm text-mist">
              Transparent packages built for daily drivers and collector cars.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-[28px] border ${
                  plan.featured
                    ? "border-ember/50 bg-ink shadow-glow"
                    : "border-white/10 bg-night"
                } p-6`}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-mist">
                  {plan.name}
                </p>
                <p className="mt-4 text-3xl font-semibold">{plan.price}</p>
                <div className="mt-6 space-y-3">
                  {plan.perks.map((perk) => (
                    <div key={perk} className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-ember" />
                      <p className="text-sm text-mist">{perk}</p>
                    </div>
                  ))}
                </div>
                <button className="mt-6 w-full rounded-full bg-ember px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-ink">
                  Choose Plan
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

