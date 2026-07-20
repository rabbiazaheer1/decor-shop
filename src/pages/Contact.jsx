import { useState } from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function Contact() {
  const { showToast } = useAppContext();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.phone.trim()) next.phone = "Phone number is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast("Please fill in all required fields");
      return;
    }
    showToast("Message sent — we'll get back to you soon");
    setForm({ name: "", email: "", phone: "", message: "" });
    setErrors({});
  };

  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-gray-800" />
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">CONTACT US</h1>
        </div>
        <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
          Questions about an order, a custom piece, or just want to say hello? Send us a
          message and our team will get back to you within one business day.
        </p>
      </section>

      {/* Map + info card */}
      <section className="relative">
        <div className="h-72 md:h-96 bg-[#2a2a2a] flex items-center justify-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10 flex flex-col items-center text-gray-300">
            <MapPin size={36} className="text-white mb-2" />
            <p className="text-sm">Map placeholder — embed your Google Map here</p>
          </div>
        </div>

        <div className="md:absolute md:right-10 md:bottom-0 md:translate-y-1/3 bg-[#f6c9ac] w-full md:w-96 px-8 py-10 space-y-8">
          <div className="flex items-start gap-4">
            <MapPin size={22} className="shrink-0 mt-1" />
            <div>
              <p className="font-bold text-lg mb-1">Address :</p>
              <p className="text-gray-700 text-sm leading-relaxed">
                123 Maple Grove Lane, Riverside, TX 76051
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone size={22} className="shrink-0 mt-1" />
            <div>
              <p className="font-bold text-lg mb-1">Phone :</p>
              <p className="text-gray-700 text-sm leading-relaxed">
                (001) 88451234
                <br />
                hello@decorationshop.com
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Clock size={22} className="shrink-0 mt-1" />
            <div>
              <p className="font-bold text-lg mb-1">Working Time :</p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Monday - Friday &nbsp; 09:00 - 20:00
                <br />
                Sunday &nbsp; 10:00 - 16:00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="max-w-4xl mx-auto px-6 md:px-10 pt-24 md:pt-32 pb-20">
        <p className="tracking-[0.3em] text-gray-400 text-sm font-medium mb-3">CONTACT US</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Please Get In Touch</h2>
        <div className="w-16 h-px bg-gray-400 mb-10" />

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <label htmlFor="name" className="block text-sm text-gray-600 mb-2">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={handleChange("name")}
                className={`w-full border-b bg-transparent py-2 outline-none text-sm transition-colors duration-300 ${
                  errors.name ? "border-red-400" : "border-gray-400 focus:border-gray-900"
                }`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-gray-600 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                className={`w-full border-b bg-transparent py-2 outline-none text-sm transition-colors duration-300 ${
                  errors.email ? "border-red-400" : "border-gray-400 focus:border-gray-900"
                }`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm text-gray-600 mb-2">
                Please Insert Phone number*
              </label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange("phone")}
                className={`w-full border-b bg-transparent py-2 outline-none text-sm transition-colors duration-300 ${
                  errors.phone ? "border-red-400" : "border-gray-400 focus:border-gray-900"
                }`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
          </div>

          <div className="mb-10">
            <label htmlFor="message" className="block text-sm text-gray-600 mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={2}
              value={form.message}
              onChange={handleChange("message")}
              className="w-full border-b border-gray-400 bg-transparent py-2 outline-none text-sm focus:border-gray-900 transition-colors duration-300 resize-none"
            />
          </div>

          <button
            type="submit"
            className="bg-gray-900 text-white px-10 py-3.5 text-sm tracking-widest font-medium hover:bg-black transition-colors duration-300"
          >
            SEND MESSAGE
          </button>
        </form>
      </section>
    </>
  );
}
