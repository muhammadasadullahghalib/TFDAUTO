import AppImage from "../components/AppImage.jsx";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const contactCards = [
  {
    title: "Studio Address",
    detail: "9482 Meridian Street, Miami, FL",
    icon: FiMapPin,
  },
  {
    title: "Call Us",
    detail: "+1 (555) 024-2026",
    icon: FiPhone,
  },
  {
    title: "Email",
    detail: "hello@TFD.com",
    icon: FiMail,
  },
];

export default function Contact() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-grid">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 lg:pt-14">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink">
            <AppImage
              src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=1400&auto=format&fit=crop"
              alt="Contact hero"
              className="h-[320px] w-full object-cover opacity-90 md:h-[380px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-transparent" />
            <div className="absolute right-6 top-6 text-xs uppercase tracking-[0.3em] text-mist">
              Home / Contact
            </div>
            <div className="absolute bottom-6 left-6 rounded-[22px] border border-white/10 bg-night/90 px-6 py-5">
              <p className="text-sm uppercase tracking-[0.35em] text-ember/70">
                Contact
              </p>
              <h1 className="mt-2 font-display text-3xl md:text-4xl">
                Book Your Appointment
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/10 bg-night p-8">
            <p className="section-subtitle">Get in touch</p>
            <h2 className="section-title">Tell us about your car</h2>
            <form className="mt-6 grid gap-4">
              <input
                className="w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-mist/70"
                placeholder="Full name"
                type="text"
              />
              <input
                className="w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-mist/70"
                placeholder="Email address"
                type="email"
              />
              <input
                className="w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-mist/70"
                placeholder="Vehicle model"
                type="text"
              />
              <textarea
                className="h-28 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-mist/70"
                placeholder="Service request"
              />
              <button className="mt-2 rounded-full bg-ember px-6 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-ink shadow-glow">
                Send Request
              </button>
            </form>
          </div>
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-ink p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                Studio hours
              </p>
              <p className="mt-3 text-sm text-mist">
                Monday - Saturday: 9:00 AM - 7:00 PM
              </p>
              <p className="text-sm text-mist">Sunday: Closed</p>
            </div>
            <div className="grid gap-4">
              {contactCards.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[22px] border border-white/10 bg-night p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-ink/70 text-ember">
                    <item.icon size={18} />
                  </div>
                  <p className="text-xs uppercase tracking-[0.3em] text-ember/70">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-mist">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


