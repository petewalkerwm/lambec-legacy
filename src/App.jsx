import React, { useState } from "react";

export default function LambecLegacySite() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Bookings", href: "#bookings" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased">
      {/* Announcement */}
      <div className="bg-emerald-900 text-white text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between">
          <p className="truncate">Available across Hokitika, Westport, Greymouth — and the South Island.</p>
          <a className="underline underline-offset-4 hover:no-underline" href="#bookings">Book a kōrero</a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3" aria-label="Lambec Legacy — Home">
              <img
                src="https://d1yei2z3i6k35z.cloudfront.net/4162257/68297aa3c3048_LogoBlackonWhite.png"
                alt="Lambec Legacy logo"
                className="h-9 w-9 rounded-xl bg-white object-contain"
              />
              <span className="font-semibold tracking-tight">Lambec Legacy</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded px-1 py-0.5"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#bookings"
                className="inline-flex items-center justify-center rounded-2xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                Book now
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen((s) => !s)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-xl border border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path
                  fillRule="evenodd"
                  d="M3.75 5.25h16.5a.75.75 0 010 1.5H3.75a.75.75 0 010-1.5zm0 6h16.5a.75.75 0 010 1.5H3.75a.75.75 0 010-1.5zm0 6h16.5a.75.75 0 010 1.5H3.75a.75.75 0 010-1.5z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Nav */}
          {menuOpen && (
            <div className="md:hidden pb-4">
              <nav className="grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#bookings"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex w-fit items-center justify-center rounded-2xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90"
                >
                  Book now
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50 via-white to-white" />
        <div className="mx-auto max-w-7xl px-4 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl/tight sm:text-5xl/tight font-extrabold tracking-tight">
              Supporting you, your community, and business.
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-prose">
              Cultural guidance, pastoral care, weddings & funerals, and practical digital support — grounded in te ao Māori and Christian faith.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#bookings"
                className="inline-flex items-center justify-center rounded-2xl bg-emerald-900 px-5 py-3 text-white font-semibold shadow hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                Book a kōrero
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 px-5 py-3 font-semibold shadow-sm hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                Explore services
              </a>
            </div>

            {/* Quick stats */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {["West Coast", "Aroha-led", "Bicultural", "Trusted"].map((label, i) => (
                <div key={i} className="rounded-2xl border border-slate-200 p-4 text-center">
                  <p className="text-2xl font-bold">{["NZ", "Care", "Practice", "Support"][i]}</p>
                  <p className="text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl border border-slate-200 shadow-sm bg-gradient-to-br from-white to-emerald-50 flex items-center justify-center">
              <div className="text-center px-6">
                <img
                  src="https://d1yei2z3i6k35z.cloudfront.net/4162257/68297aa3c3048_LogoBlackonWhite.png"
                  alt="Lambec Legacy"
                  className="mx-auto h-16 w-16 object-contain mb-4"
                />
                <p className="text-sm text-slate-500">Serving Hokitika, Westport, Greymouth, and the South Island.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">Services</h2>
            <p className="mt-2 text-slate-600">Support for individuals, whānau, and organisations.</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Cultural (Te Ao Māori)", body: "Te Reo Māori, Pepeha & Mihi, Tikanga & Kawa, Whaikōrero coaching." },
              { title: "Support (Celebrant & Pastoral)", body: "Marriage & Civil Celebrant, Funeral Officiant, Pastoral Care." },
              { title: "Digital & AI Training", body: "Practical guidance to grow capability and confidence online." },
            ].map((card, idx) => (
              <div key={idx} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow transition-shadow">
                <div className="h-10 w-10 rounded-xl bg-emerald-900 mb-4" />
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{card.body}</p>
                <a href="#bookings" className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">
                  Book this
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <div className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">About Lambec Legacy</h2>
            <p className="mt-3 text-slate-600">
              At Lambec Legacy, we are a family-owned business deeply rooted in the values of faith, whānau, and cultural heritage. Based on the ruggedly beautiful
              West Coast of Te Waipounamu (South Island), our mission is to support individuals and communities through life's significant moments with compassion
              and respect.
            </p>
            <p className="mt-3 text-slate-600">
              Pete is a devoted husband and father of five. Raised within te ao Māori and grounded in Christian faith, he brings a unique blend of spiritual insight
              and cultural understanding to his work. Holding a Bachelor of Divinity from the Christian Leaders Institute, Pete is equipped to offer pastoral care
              and officiate funerals that honour both spiritual and cultural traditions.
            </p>
            <p className="mt-3 text-slate-600">
              Our services extend to providing guidance in te reo Māori, assisting with pepeha and mihi, and navigating the intricacies of tikanga and kawa.
              Recognizing the evolving landscape of business, we also embrace digital innovation and AI training as essential tools for growth and connection.
            </p>
            <ul className="mt-6 space-y-2 text-slate-700">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-900" />
                <span>Aroha-led practice</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-900" />
                <span>Bicultural excellence</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-900" />
                <span>Whānau-centred support</span>
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl border border-slate-200 shadow-sm bg-gradient-to-br from-white to-emerald-50" />
            <div className="absolute -bottom-6 -right-6 hidden sm:block rounded-3xl border border-slate-200 bg-white p-6 shadow">
              <p className="text-sm font-semibold">Fast facts</p>
              <p className="text-xs text-slate-600">• Based in Greymouth • Serving NZ-wide • Christian Leaders Institute graduate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bookings — Netlify Form */}
      <section id="bookings" className="bg-emerald-50 border-y border-emerald-100">
        <div className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-1 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Bookings</h2>
            <p className="mt-2 text-slate-700">
              Fill out the form and we’ll confirm by email. Prefer a quick chat? Email{" "}
              <a className="underline underline-offset-4" href="mailto:admin@lambeclegacy.com">admin@lambeclegacy.com</a>.
            </p>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <form
                name="booking"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
              >
                <input type="hidden" name="form-name" value="booking" />
                <input type="hidden" name="to" value="admin@lambeclegacy.com" />
                <p className="hidden">
                  <label>
                    Don’t fill this out if you’re human: <input name="bot-field" />
                  </label>
                </p>

                <label className="block text-sm font-semibold">Full name
                  <input required type="text" name="name" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                </label>
                <label className="mt-4 block text-sm font-semibold">Email
                  <input required type="email" name="email" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                </label>
                <label className="mt-4 block text-sm font-semibold">Service
                  <select required name="service" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600">
                    <option value="Wedding & Civil Celebrant">Wedding & Civil Celebrant</option>
                    <option value="Funeral Officiant">Funeral Officiant</option>
                    <option value="Pastoral Care">Pastoral Care</option>
                    <option value="Te Reo Māori & Tikanga">Te Reo Māori & Tikanga</option>
                    <option value="Cultural Supervision">Cultural Supervision</option>
                    <option value="Digital & AI Training">Digital & AI Training</option>
                  </select>
                </label>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="mt-4 block text-sm font-semibold">Preferred date
                    <input required type="date" name="date" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                  </label>
                  <label className="mt-4 block text-sm font-semibold">Preferred time
                    <input required type="time" name="time" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                  </label>
                </div>
                <label className="mt-4 block text-sm font-semibold">Notes
                  <textarea rows={4} name="notes" placeholder="Anything we should know?" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                </label>
                <button
                  type="submit"
                  className="mt-6 inline-flex items-center justify-center rounded-2xl bg-emerald-900 px-5 py-3 text-white font-semibold shadow hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  Request booking
                </button>
              </form>
            </div>
            <p className="mt-3 text-xs text-slate-500">We reply within 1–2 business days.</p>
          </div>
        </div>
      </section>

      {/* Contact — Netlify Form */}
      <section id="contact" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
            <p className="mt-2 text-slate-600">
              Email us at <a className="underline underline-offset-4" href="mailto:admin@lambeclegacy.com">admin@lambeclegacy.com</a> or use the quick form.
            </p>
            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
              >
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="to" value="admin@lambeclegacy.com" />
                <p className="hidden">
                  <label>
                    Don’t fill this out if you’re human: <input name="bot-field" />
                  </label>
                </p>

                <label className="block text-sm font-semibold">Name
                  <input required type="text" name="name" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                </label>
                <label className="mt-4 block text-sm font-semibold">Email
                  <input required type="email" name="email" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                </label>
                <label className="mt-4 block text-sm font-semibold">Message
                  <textarea required rows={4} name="message" className="mt-1 block w-full rounded-xl border-slate-300 focus:border-emerald-600 focus:ring-emerald-600" />
                </label>
                <button
                  type="submit"
                  className="mt-6 inline-flex items-center justify-center rounded-2xl bg-emerald-900 px-5 py-3 text-white font-semibold shadow hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  Send
                </button>
              </form>
            </div>
            <p className="mt-3 text-xs text-slate-500">By submitting, you agree to our friendly privacy policy.</p>
          </div>

          {/* Quick contact */}
          <div className="grid gap-6 content-start">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <p className="text-sm font-semibold">Quick contact</p>
              <div className="mt-3 grid gap-2 text-sm text-slate-700">
                <p>
                  <span className="font-semibold">Email:</span> admin@lambeclegacy.com
                </p>
                <p>
                  <span className="font-semibold">Location:</span> West Coast, Te Waipounamu (South Island)
                </p>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <p className="text-sm font-semibold">Hours</p>
              <p className="mt-1 text-sm text-slate-600">By appointment • Evening/weekend ceremonies by arrangement</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <a href="#home" className="flex items-center gap-3" aria-label="Lambec Legacy — Home">
              <img
                src="https://d1yei2z3i6k35z.cloudfront.net/4162257/68297aa3c3048_LogoBlackonWhite.png"
                alt="Lambec Legacy logo"
                className="h-8 w-8 rounded-xl bg-white object-contain"
              />
              <span className="font-semibold tracking-tight">Lambec Legacy</span>
            </a>
            <p className="text-xs text-slate-500">© {new Date().getFullYear()} Lambec Legacy. All rights reserved.</p>
            <div className="flex items-center gap-4 text-sm">
              <a href="#" className="underline underline-offset-4">Privacy</a>
              <a href="#" className="underline underline-offset-4">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
