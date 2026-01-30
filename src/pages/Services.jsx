import AppImage from "../components/AppImage.jsx";
import { FiDroplet, FiEye, FiLayers, FiShield, FiTool, FiZap } from "react-icons/fi";

const serviceCards = [
  {
    title: "Interior Detailing",
    desc: "Deep clean leather, fabric, and trims with premium protection.",
    icon: FiLayers,
  },
  {
    title: "Paint Correction",
    desc: "Restore gloss and remove swirl marks for a mirror finish.",
    icon: FiZap,
  },
  {
    title: "Ceramic Coating",
    desc: "Hydrophobic protection engineered for long-lasting shine.",
    icon: FiShield,
  },
  {
    title: "Engine Bay Care",
    desc: "Safe degreasing and dressing for a refined under-hood look.",
    icon: FiTool,
  },
  {
    title: "Wheel & Rim Detail",
    desc: "Precision cleaning plus protective coating to resist brake dust.",
    icon: FiDroplet,
  },
  {
    title: "Glass Restoration",
    desc: "Crystal-clear visibility with streak-free finishing.",
    icon: FiEye,
  },
];

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 lg:pt-14">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=1400&auto=format&fit=crop"
              alt="Detailing service"
              className="h-[320px] w-full object-cover opacity-90 md:h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-transparent" />
            <div className="absolute right-6 top-6 text-xs uppercase tracking-[0.3em] text-mist">
              Home / Services
            </div>
            <div className="absolute bottom-6 left-6 rounded-[22px] border border-white/10 bg-night/90 px-6 py-5">
              <p className="text-sm uppercase tracking-[0.35em] text-ember/70">
                Services
              </p>
              <h1 className="mt-2 font-display text-3xl md:text-4xl">
                Premium Care Packages
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-subtitle">What we do</p>
            <h2 className="section-title">Luxury Detailing Services</h2>
          </div>
          <p className="max-w-md text-sm text-mist">
            Every service is customized with meticulous care and premium-grade
            products to protect your vehicle.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((service) => (
            <article
              key={service.title}
              className="rounded-[24px] border border-white/10 bg-night p-5"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-ink/70 text-ember">
                <service.icon size={20} />
              </div>
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm text-mist">{service.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-night/60">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-[28px] border border-white/10 bg-ink p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
              Our promise
            </p>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              Every appointment includes a dedicated inspection, premium
              protection, and a flawless presentation at delivery.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
              alt="Detailing showcase"
              className="h-full min-h-[280px] w-full object-cover"
            />
            <div className="absolute bottom-6 right-6 rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                Quality first
              </p>
              <p className="mt-2 text-sm text-mist">
                Certified techniques, premium products.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

