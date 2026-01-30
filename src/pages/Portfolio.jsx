import AppImage from "../components/AppImage.jsx";

const gallery = [
  {
    title: "Executive Sedan Detail",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Luxury SUV Protection",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Interior Restoration",
    image:
      "https://images.unsplash.com/photo-1515920038283-19f6e73e7c3a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Performance Coupe Polish",
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Showroom Prep",
    image:
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Detailing Studio Session",
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Portfolio() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 lg:pt-14">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1400&auto=format&fit=crop"
              alt="Portfolio hero"
              className="h-[320px] w-full object-cover opacity-90 md:h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-transparent" />
            <div className="absolute right-6 top-6 text-xs uppercase tracking-[0.3em] text-mist">
              Home / Portfolio
            </div>
            <div className="absolute bottom-6 left-6 rounded-[22px] border border-white/10 bg-night/90 px-6 py-5">
              <p className="text-sm uppercase tracking-[0.35em] text-ember/70">
                Portfolio
              </p>
              <h1 className="mt-2 font-display text-3xl md:text-4xl">
                Showroom Results
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-subtitle">Our work</p>
            <h2 className="section-title">Latest Transformations</h2>
          </div>
          <p className="max-w-md text-sm text-mist">
            Explore a selection of high-end detailing sessions and luxury
            vehicle care.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-[26px] border border-white/10 bg-night"
            >
              <AppImage
                src={item.image}
                alt={item.title}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-base font-semibold">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

