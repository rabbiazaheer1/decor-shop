import { Truck, ShoppingCart, CreditCard } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { testimonials } from "../data/testimonials";
import { clients } from "../data/clients";

const whyChooseUs = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "Every order ships free within the continental US, with tracking from the moment it leaves our workshop.",
  },
  {
    icon: ShoppingCart,
    title: "15 Days Return",
    desc: "Not the right fit for your space? Send it back within 15 days for a full refund, no questions asked.",
  },
  {
    icon: CreditCard,
    title: "Best Deal Online",
    desc: "We work directly with makers, which keeps our prices honest without cutting corners on quality.",
  },
];

export default function About() {
  return (
    <>
      {/* Hero / intro */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-gray-800" />
            <h1 className="text-3xl md:text-4xl font-extrabold">About The Company</h1>
          </div>
          <p className="text-gray-500 leading-relaxed mb-6">
            Decoration started as a small workshop with one goal: build furniture people
            would actually want to keep for years, not replace every season. Every piece we
            carry is chosen for the quality of its materials and the honesty of its design.
          </p>
          <p className="text-gray-500 leading-relaxed">
            Today we work with a small network of independent makers across the country,
            each bringing their own craft to the collection while keeping the same simple
            promise — furniture that looks good and lasts.
          </p>
        </div>

        <div className="space-y-10">
          <div>
            <span className="inline-block bg-[#f6c9ac] px-5 py-2.5 font-bold text-lg mb-4">
              Our Mission
            </span>
            <p className="text-gray-500 leading-relaxed">
              To make thoughtfully designed, well-built furniture accessible without the
              premium markup — so a considered home doesn't have to come with a
              designer-only price tag.
            </p>
          </div>
          <div>
            <span className="inline-block bg-[#f6c9ac] px-5 py-2.5 font-bold text-lg mb-4">
              Our Vision
            </span>
            <p className="text-gray-500 leading-relaxed">
              A future where every home is furnished with pieces built to be kept, repaired,
              and passed on — not discarded after a couple of years.
            </p>
          </div>
        </div>
      </section>

      {/* Lifestyle banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <div className="h-64 md:h-96 rounded-sm bg-gradient-to-r from-[#eeeeee] via-[#f6c9ac] to-[#eeeeee]" />
      </section>

      {/* Why choose us */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pb-16">
        <SectionHeading eyebrow="OUR FEATURE" title="Why Choose Us" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {whyChooseUs.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="border border-gray-200 p-10 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <Icon size={40} className="text-orange-300 mx-auto mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative bg-[#2b2b2b] py-20 px-6 md:px-10">
        <div className="relative z-10 max-w-6xl mx-auto">
          <SectionHeading eyebrow="TESTIMONIAL" title="Our Client Say" light />
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 md:p-10 relative">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-[#f6c9ac] flex items-center justify-center font-bold text-gray-800 shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{t.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="tracking-[0.3em] text-gray-400 text-sm font-medium mb-3">
            OUR CLIENTS
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
            We turn ideas into
            <br />
            works of art
          </h2>
          <div className="w-16 h-px bg-gray-400 mb-5" />
          <p className="text-gray-500 leading-relaxed max-w-sm">
            A few of the studios and retailers we've partnered with on custom collections
            over the years.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 place-items-center">
          {clients.map((name) => (
            <p
              key={name}
              className="text-gray-400 font-semibold tracking-wide text-center hover:text-gray-600 transition-colors duration-300"
            >
              {name}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
