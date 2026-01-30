import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const container = document.querySelector("main");
    if (!container) return;

    const targets = Array.from(
      container.querySelectorAll(
        "[data-reveal], h1, h2, h3, h4, p, article, button, img, .section-title, .section-subtitle"
      )
    );

    const directions = ["up", "left", "right", "down"];

    targets.forEach((el, index) => {
      el.classList.add("reveal");
      if (!el.dataset.direction) {
        el.dataset.direction = directions[index % directions.length];
      }
      el.style.setProperty("--reveal-delay", `${(index % 6) * 80}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-ink text-white">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ember/40">
              <div className="h-4 w-4 rounded-full bg-ember/80" />
            </div>
            <div>
              <p className="font-display text-lg">TFD.</p>
              <p className="text-xs uppercase tracking-[0.35em] text-ember/70">
                Auto Detail
              </p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-mist lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-mist transition hover:border-ember/40 hover:text-white md:inline-flex">
              Book Now
            </button>
            <button className="rounded-full bg-ember px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-ink shadow-glow">
              Appointment
            </button>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-ink">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ember/40">
                <div className="h-4 w-4 rounded-full bg-ember/80" />
              </div>
              <div>
                <p className="font-display text-lg">TFD.</p>
                <p className="text-xs uppercase tracking-[0.35em] text-ember/70">
                  Auto Detail
                </p>
              </div>
            </div>
            <p className="text-sm text-mist">
              Bespoke detailing services for luxury vehicles. Precision care,
              premium products, and unforgettable results.
            </p>
          </div>
          <div className="space-y-3 text-sm text-mist">
            <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
              Services
            </p>
            <p>Interior detailing</p>
            <p>Paint correction</p>
            <p>Ceramic coating</p>
            <p>Detailing studio</p>
          </div>
          <div className="space-y-3 text-sm text-mist">
            <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
              Contact
            </p>
            <p>hello@TFD.com</p>
            <p>+1 (555) 024-2026</p>
            <p>Miami, Florida</p>
          </div>
        </div>
        <div className="border-t border-white/5 py-6 text-center text-xs uppercase tracking-[0.3em] text-mist">
          (c) 2026 TFD. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

