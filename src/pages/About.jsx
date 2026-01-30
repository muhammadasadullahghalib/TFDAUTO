import AppImage from "../components/AppImage.jsx";
import {
  FiAward,
  FiHeart,
  FiSettings,
  FiShield,
  FiStar,
  FiTool,
} from "react-icons/fi";

const aboutStats = [
  { value: "34K+", label: "Happy Owners" },
  { value: "12+", label: "Detailing Expertise" },
  { value: "95%", label: "Returning Clients" },
  { value: "100%", label: "Luxury Products" },
];

const focusCards = [
  {
    title: "Luxury-Level Detailing",
    desc: "Meticulous multi-step care for paint, trim, and interior surfaces.",
    icon: FiStar,
  },
  {
    title: "Expert Precision Repairs",
    desc: "Corrective polishing and fine restoration for flawless finishes.",
    icon: FiTool,
  },
  {
    title: "Premium-Grade Products",
    desc: "Only pro-approved formulas trusted by high-end manufacturers.",
    icon: FiShield,
  },
  {
    title: "Passion-Driven Specialists",
    desc: "Certified technicians obsessed with every final touch.",
    icon: FiHeart,
  },
  {
    title: "Trusted by Car Enthusiasts",
    desc: "Collectors and daily drivers who return for consistent results.",
    icon: FiAward,
  },
  {
    title: "Tailored Service Experience",
    desc: "Flexible packages that match your vehicle and lifestyle.",
    icon: FiSettings,
  },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 lg:pt-14">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?q=80&w=1400&auto=format&fit=crop"
              alt="TFD team"
              className="h-[320px] w-full object-cover opacity-90 md:h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-transparent" />
            <div className="absolute right-6 top-6 text-xs uppercase tracking-[0.3em] text-mist">
              Home / About us
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="rounded-[22px] border border-white/10 bg-night/90 px-6 py-5">
                <p className="text-sm uppercase tracking-[0.35em] text-ember/70">
                  About us
                </p>
                <h1 className="mt-2 font-display text-3xl md:text-4xl">
                  Crafting Luxury, One Car at a Time.
                </h1>
              </div>
              <div className="hidden overflow-hidden rounded-2xl border border-white/10 bg-ink/80 backdrop-blur md:block">
                <AppImage
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=480&auto=format&fit=crop"
                  alt="Detailing team"
                  className="h-24 w-44 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8">
            <div>
              <p className="section-subtitle">About us</p>
              <h2 className="section-title">
                Crafting Luxury, One Car at a Time
              </h2>
            </div>
            <div className="space-y-5 text-sm text-mist">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                  Our Story
                </p>
                <p className="mt-3 leading-relaxed">
                  We combine advanced detailing techniques, premium-grade
                  products, and expert craftsmanship to deliver results that go
                  beyond standard care.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                  Our Philosophy
                </p>
                <p className="mt-3 leading-relaxed">
                  Every polish, every panel, and every protective coating is an
                  act of care. Our philosophy is to elevate your driving
                  experience through flawless finishes and refined beauty.
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-ink">
              <AppImage
                src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=1200&auto=format&fit=crop"
                alt="Studio detailing"
                className="h-full min-h-[260px] w-full object-cover"
              />
              <button className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white backdrop-blur">
                Watch video
              </button>
            </div>
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[22px] border border-white/10 bg-night">
                <AppImage
                  src="https://images.unsplash.com/photo-1515920038283-19f6e73e7c3a?q=80&w=600&auto=format&fit=crop"
                  alt="Detailing session"
                  className="h-40 w-full object-cover"
                />
              </div>
              <div className="rounded-[22px] border border-white/10 bg-night p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                  Our commitment
                </p>
                <p className="mt-2 text-sm text-mist">
                  Consistency and premium quality in every project.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-y border-white/5 py-8 md:grid-cols-4">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <p className="text-2xl font-semibold">{stat.value}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-mist">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-night/60">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-[28px] border border-white/10 bg-ink p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
              Our Mission
            </p>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              To redefine automotive care by combining artistry, innovation, and
              sustainability, delivering unmatched detailing and repairs that
              protect both your car and the environment.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop"
              alt="Detailing crew"
              className="h-full min-h-[280px] w-full object-cover"
            />
            <div className="absolute right-6 top-6 rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                Our vision
              </p>
              <p className="mt-2 text-sm text-mist">
                Set the global benchmark for luxury car detailing and repair.
              </p>
            </div>
            <button className="absolute bottom-6 right-6 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white backdrop-blur">
              Play
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="section-subtitle">Why choose us</p>
            <h2 className="section-title">
              TFD is the trusted choice for drivers seeking perfection.
            </h2>
          </div>
          <p className="max-w-md text-sm text-mist">
            Luxury is in the details. Every polish, every repair, every touch.
            Discover why TFD is trusted by drivers who demand perfection.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {focusCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[24px] border border-white/10 bg-night p-5"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-ink/70 text-ember">
                <card.icon size={20} />
              </div>
              <h3 className="text-base font-semibold">{card.title}</h3>
              <p className="mt-3 text-sm text-mist">{card.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-night/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="rounded-[30px] border border-white/10 bg-ink p-8 md:p-12">
            <p className="section-subtitle">Your luxury ride awaits</p>
            <h2 className="section-title">
              At TFD, your car deserves meticulous care that transforms every
              drive into luxury.
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-mist">
              From detailing to repair, we deliver excellence that redefines how
              your car looks, feels, and performs.
            </p>
            <div className="mt-8 overflow-hidden rounded-[26px] border border-white/10 bg-night">
              <AppImage
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400&auto=format&fit=crop"
                alt="Luxury car"
                className="h-64 w-full object-cover md:h-72"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


