import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Instagram } from "lucide-react";

// Tailwind-based single-file React component
// Drop into a Create React App or Next.js page. Requires Tailwind, framer-motion, lucide-react.

export default function TapOutTrailersLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-slate-900">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center font-bold text-lg">TT</div>
          <div>
            <h1 className="text-xl font-semibold">Tap Out Trailers LLC</h1>
            <p className="text-sm text-slate-600">Mobile beer tap trailer rentals — weddings, private events & more</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm items-center">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#gallery" className="hover:underline">Gallery</a>
          <a href="#book" className="hover:underline">Book</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Bring the bar to your event</h2>
            <p className="mt-4 text-slate-700">We provide a clean, stylish mobile beer tap trailer and professional staff for weddings, private parties, corporate events, and festivals across Ohio.</p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a href="#book" className="inline-block px-6 py-3 bg-black text-white rounded-2xl text-sm font-medium">Book Now</a>
              <a href="#contact" className="inline-block px-6 py-3 border border-slate-200 rounded-2xl text-sm">Contact Us</a>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-600">
              <div>
                <strong>Service Area</strong>
                <div>Central & SE Ohio</div>
              </div>
              <div>
                <strong>Events</strong>
                <div>Weddings · Private Parties · Corporate</div>
              </div>
              <div>
                <strong>Availability</strong>
                <div>Seasonal — book early</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="rounded-2xl overflow-hidden shadow-lg">
            <img src="/tap-trailer-hero.jpg" alt="Tap Out Trailer" className="w-full h-80 object-cover" />
          </motion.div>
        </section>

        <section id="services" className="py-10">
          <h3 className="text-2xl font-bold">What we offer</h3>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard title="Wedding Packages" desc="Full-service setup, certified servers, and day-of support so you can enjoy every moment." />
            <ServiceCard title="Private Events" desc="Birthday parties, reunions, and backyard celebrations — we bring the kegs and the taps." />
            <ServiceCard title="Corporate & Festivals" desc="Professional staff, compliance with local regulations, and flexible setups for larger events." />
          </div>
        </section>

        <section id="gallery" className="py-10">
          <h3 className="text-2xl font-bold">Gallery</h3>
          <p className="text-slate-600 mt-2">Real events we've served.</p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <GalleryImage src="/gallery1.jpg" alt="Wedding setup" />
            <GalleryImage src="/gallery2.jpg" alt="Trailer closeup" />
            <GalleryImage src="/gallery3.jpg" alt="Couple serving" />
            <GalleryImage src="/gallery4.jpg" alt="Night event" />
          </div>
        </section>

        <section id="book" className="py-10">
          <h3 className="text-2xl font-bold">Request a Quote</h3>
          <p className="text-slate-600 mt-2">Tell us a little about your event and we'll follow up with pricing and availability.</p>

          <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); alert('Thanks — we received your request! (Demo)'); }}>
            <input required placeholder="Your name" className="p-3 rounded-lg border" />
            <input required placeholder="Email" type="email" className="p-3 rounded-lg border" />
            <input required placeholder="Phone" className="p-3 rounded-lg border" />
            <input placeholder="Event date (optional)" className="p-3 rounded-lg border" />
            <textarea placeholder="Tell us about your event" className="md:col-span-2 p-3 rounded-lg border" rows={4} />
            <button type="submit" className="md:col-span-2 py-3 rounded-2xl bg-black text-white">Send Request</button>
          </form>
        </section>

        <section id="contact" className="py-10">
          <h3 className="text-2xl font-bold">Contact</h3>
          <div className="mt-6 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-slate-700">Tap Out Trailers LLC
                <br />4735 Stemen Rd, Baltimore, OH
              </p>

              <div className="mt-4 flex flex-col gap-3 text-slate-700">
                <div className="flex items-center gap-2"><Phone size={16} /> 614-715-3863</div>
                <div className="flex items-center gap-2"><Phone size={16} /> 614-961-7525</div>
                <div className="flex items-center gap-2"><Mail size={16} /> tapouttrailersllc@gmail.com</div>
                <div className="flex items-center gap-2"><Instagram size={16} /> @tapoutrailersllc</div>
              </div>

              <p className="text-sm text-slate-500 mt-4">If you have a private event, wedding, or more — text or call us at the numbers above.</p>
            </div>

            <div>
              <iframe title="map" src="https://www.google.com/maps?q=4735+Stemen+Rd+Baltimore+OH&output=embed" className="w-full h-56 rounded-lg border-0" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t mt-12 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-600">© {new Date().getFullYear()} Tap Out Trailers LLC. All rights reserved.</div>
          <div className="text-sm text-slate-600">Built with care • Available for bookings across Ohio</div>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ title, desc }) {
  return (
    <div className="p-5 bg-white rounded-2xl shadow-sm border">
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function GalleryImage({ src, alt }) {
  return (
    <div className="rounded-xl overflow-hidden bg-slate-100 h-40 flex items-center justify-center">
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}