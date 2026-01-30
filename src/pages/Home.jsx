import AppImage from "../components/AppImage.jsx";
import { FiAward, FiStar, FiUsers } from "react-icons/fi";

const stats = [
  { label: "Detailing Experts", value: "28+", icon: FiAward },
  { label: "Luxury Cars Served", value: "4.9K+", icon: FiUsers },
  { label: "Average Rating", value: "4.9/5", icon: FiStar },
];

const serviceCards = [
  {
    title: "Interior Detailing",
    desc: "Deep clean leather, fabric, and trims with premium protection.",
    image:
      "https://images.unsplash.com/photo-1515920038283-19f6e73e7c3a?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Paint Correction",
    desc: "Restore gloss and remove swirl marks for a mirror finish.",
    image:
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Ceramic Coating",
    desc: "Hydrophobic protection engineered for long-lasting shine.",
    image:
      "https://images.unsplash.com/photo-1523983302122-73b73f7b3c8a?q=80&w=800&auto=format&fit=crop",
  },
];

const processSteps = [
  {
    title: "Inspection",
    desc: "We assess paint, interior, and trim to tailor the perfect plan.",
  },
  {
    title: "Precision Detail",
    desc: "Multi-step wash, decontamination, and careful surface prep.",
  },
  {
    title: "Protection",
    desc: "Sealants and coatings added to lock in gloss and resist wear.",
  },
  {
    title: "Delivery",
    desc: "Final check, scent refresh, and presentation for pickup.",
  },
];

const testimonialCards = [
  {
    name: "Arianna M.",
    role: "Porsche Owner",
    quote:
      "The team treated my 911 like a show car. The finish and interior feel brand new.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Daniel K.",
    role: "Range Rover Owner",
    quote:
      "Best detailing experience I have had. Clean, precise, and worth every minute.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop",
  },
];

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

const blogCards = [
  {
    title: "How to keep ceramic coating flawless",
    date: "Jan 12, 2026",
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "5 signs your interior needs detailing",
    date: "Jan 04, 2026",
    image:
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Choosing the right paint protection",
    date: "Dec 19, 2025",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=900&auto=format&fit=crop",
  },
];

const partnerLogos = ["Sage", "North", "Gloud", "Motion", "Violet"];

const profileAvatars = [
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=160&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=160&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=160&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=160&auto=format&fit=crop",
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="absolute right-0 top-20 h-56 w-56 rounded-full bg-ember/10 blur-3xl" />
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div className="space-y-8">
            <p className="section-subtitle">Premium auto detailing</p>
            <div className="space-y-4">
              <h1 className="font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
                Detailing That Defines True Luxury.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-mist md:text-base">
                Precision cleaning, correction, and protection for every vehicle.
                TFD delivers boutique service with showroom results.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button className="rounded-full bg-ember px-6 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-ink shadow-glow">
                Get Started
              </button>
              <button className="rounded-full border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.32em] text-mist transition hover:border-ember/50 hover:text-white">
                View Services
              </button>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {profileAvatars.map((src, index) => (
                  <AppImage
                    key={src}
                    src={src}
                    alt={`Client ${index + 1}`}
                    className="h-10 w-10 rounded-full border-2 border-ink object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold">3,200+ happy drivers</p>
                <p className="text-xs text-mist">Premium care, repeat clients</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-night p-3 shadow-2xl">
              <AppImage
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
                alt="Detailing interior"
                className="h-[360px] w-full rounded-[22px] object-cover md:h-[420px]"
              />
              <div className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                  New Arrival
                </p>
                <p className="text-sm font-semibold">Custom Interior Care</p>
              </div>
            </div>
            <div className="absolute -left-8 bottom-12 z-20 hidden w-52 rounded-2xl border border-white/10 bg-ink/90 px-3 pb-4 pt-3 backdrop-blur lg:block">
              <div className="overflow-hidden rounded-xl">
                <AppImage
                  src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=600&auto=format&fit=crop"
                  alt="Interior detailing"
                  className="h-28 w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-mist">Ultimate interior finish</p>
            </div>
            <div className="absolute -right-6 top-12 hidden w-48 rounded-2xl border border-white/10 bg-ink/90 p-3 backdrop-blur lg:block">
              <div className="flex items-center justify-between text-xs text-mist">
                <span>Detailing Score</span>
                <span className="font-semibold text-white">96%</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[96%] rounded-full bg-ember" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-night">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-6 py-10 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-ink/70 text-ember">
                <stat.icon size={20} />
              </div>
              <div>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-subtitle">Premium solutions</p>
            <h2 className="section-title">Premium Car Care Solutions</h2>
          </div>
          <button className="rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-mist transition hover:border-ember/50 hover:text-white">
            View All Services
          </button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {serviceCards.map((service) => (
            <article
              key={service.title}
              className="rounded-[26px] border border-white/10 bg-night p-4 transition hover:border-ember/40"
            >
              <div className="overflow-hidden rounded-[20px]">
                <AppImage
                  src={service.image}
                  alt={service.title}
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="mt-5 space-y-2">
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="text-sm text-mist">{service.desc}</p>
              </div>
              <button className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ember">
                Learn More
                <span className="h-2 w-6 rounded-full bg-ember/70" />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-night/60">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=1200&auto=format&fit=crop"
              alt="Video preview"
              className="h-full min-h-[320px] w-full object-cover"
            />
            <button className="absolute left-8 top-8 rounded-full border border-white/40 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-white backdrop-blur">
              Play Reel
            </button>
            <div className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                Featured
              </p>
              <p className="text-sm font-semibold">
                Crafting Luxury, One Car at a Time
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <p className="section-subtitle">Our promise</p>
            <h2 className="section-title">
              Premium care from certified detailing experts.
            </h2>
            <p className="text-sm leading-relaxed text-mist">
              From daily drivers to collector vehicles, we deliver flawless
              finishes with careful attention to every surface. Our studio uses
              professional-grade tools, trusted products, and detail-focused
              technicians.
            </p>
            <div className="grid gap-4">
              {[
                "Paint-safe washing and decontamination",
                "Interior restoration and leather protection",
                "Precision correction and ceramic coatings",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/60 px-4 py-3"
                >
                  <span className="h-2 w-2 rounded-full bg-ember" />
                  <p className="text-sm text-mist">{item}</p>
                </div>
              ))}
            </div>
            <button className="rounded-full bg-ember px-6 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-ink shadow-glow">
              Book Service
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-subtitle">Process</p>
            <h2 className="section-title">How We Detail Your Car</h2>
          </div>
          <p className="max-w-md text-sm text-mist">
            A seamless four-step process tailored to your vehicle and lifestyle.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-[24px] border border-white/10 bg-night p-5"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                Step {index + 1}
              </p>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-mist">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-night/60">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="section-subtitle">Portfolio</p>
            <h2 className="section-title">Showroom Results, Every Visit</h2>
            <p className="mt-4 text-sm text-mist">
              Explore our latest transformations featuring luxury sedans, SUVs,
              and exotic builds.
            </p>
            <div className="mt-6 space-y-4">
              {[
                "Paint correction + ceramic coating",
                "Interior restoration and steam treatment",
                "Gloss enhancement and rim detailing",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/60 px-4 py-3"
                >
                  <span className="h-2 w-2 rounded-full bg-ember" />
                  <p className="text-sm text-mist">{item}</p>
                </div>
              ))}
            </div>
            <button className="mt-8 rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-mist transition hover:border-ember/50 hover:text-white">
              View Portfolio
            </button>
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop"
              alt="Detailing showcase"
              className="h-full min-h-[320px] w-full object-cover"
            />
            <div className="absolute bottom-6 right-6 rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                125+ reviews
              </p>
              <p className="text-sm font-semibold">Trusted by collectors</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-subtitle">Testimonials</p>
            <h2 className="section-title">What Clients Say About TFD</h2>
          </div>
          <button className="rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-mist transition hover:border-ember/50 hover:text-white">
            Read All
          </button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonialCards.map((review) => (
            <article
              key={review.name}
              className="rounded-[28px] border border-white/10 bg-night p-6"
            >
              <div className="flex items-center gap-4">
                <AppImage
                  src={review.image}
                  alt={review.name}
                  className="h-14 w-14 rounded-2xl object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">
                    {review.role}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm text-mist">{review.quote}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-night/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="section-subtitle">Pricing</p>
              <h2 className="section-title">Luxury Care, Tailored to You</h2>
            </div>
            <p className="max-w-md text-sm text-mist">
              Transparent packages built for every type of vehicle and lifestyle.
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

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-subtitle">Journal</p>
            <h2 className="section-title">Latest from TFD</h2>
          </div>
          <button className="rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-mist transition hover:border-ember/50 hover:text-white">
            View Blog
          </button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blogCards.map((post) => (
            <article
              key={post.title}
              className="rounded-[26px] border border-white/10 bg-night p-4"
            >
              <div className="overflow-hidden rounded-[20px]">
                <AppImage
                  src={post.image}
                  alt={post.title}
                  className="h-40 w-full object-cover"
                />
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-mist">
                {post.date}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-night">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm uppercase tracking-[0.35em] text-mist">
          {partnerLogos.map((logo) => (
            <span key={logo} className="opacity-70">
              {logo}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}


