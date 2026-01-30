import AppImage from "../components/AppImage.jsx";

const posts = [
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

export default function Blog() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 lg:pt-14">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1523983302122-73b73f7b3c8a?q=80&w=1400&auto=format&fit=crop"
              alt="Blog hero"
              className="h-[320px] w-full object-cover opacity-90 md:h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-transparent" />
            <div className="absolute right-6 top-6 text-xs uppercase tracking-[0.3em] text-mist">
              Home / Blog
            </div>
            <div className="absolute bottom-6 left-6 rounded-[22px] border border-white/10 bg-night/90 px-6 py-5">
              <p className="text-sm uppercase tracking-[0.35em] text-ember/70">
                Blog
              </p>
              <h1 className="mt-2 font-display text-3xl md:text-4xl">
                Latest from TFD
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-subtitle">Journal</p>
            <h2 className="section-title">Care Tips & Studio News</h2>
          </div>
          <p className="max-w-md text-sm text-mist">
            Insights from our detailing experts to help keep your vehicle in
            pristine condition.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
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
    </>
  );
}


