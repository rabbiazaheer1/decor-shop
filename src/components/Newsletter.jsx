import { useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function Newsletter() {
  const { showToast: onNotify } = useAppContext();
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!email) return;
    onNotify("Subscribed to newsletter");
    setEmail("");
  };

  return (
    <section className="grid md:grid-cols-2">
      <div className="bg-[#e9e9e9] px-10 py-20 flex flex-col justify-center">
        <h3 className="text-3xl font-bold mb-6 leading-snug">
          Follow Our Product
          <br />
          On Instagram
        </h3>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold border-b border-orange-300 w-fit pb-1 hover:text-orange-600 hover:border-orange-500 transition-colors duration-300"
        >
          @DECORATION_SHOP
        </a>
      </div>

      <div className="bg-[#f6c9ac] px-10 py-20 flex flex-col justify-center">
        <h3 className="text-3xl font-bold mb-4">Join To Newsletter</h3>
        <p className="text-gray-700 mb-8 max-w-sm leading-relaxed">
          Get first access to new arrivals, seasonal sales, and styling ideas.
        </p>
        <div className="flex border-b border-gray-500 max-w-md focus-within:border-gray-900 transition-colors duration-300">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Insert your email"
            className="bg-transparent flex-1 py-2 outline-none placeholder-gray-500 text-sm"
          />
          <button
            onClick={handleSubmit}
            className="text-sm font-semibold tracking-wide hover:text-gray-900/70 transition-colors duration-300"
          >
            SUBMIT
          </button>
        </div>
      </div>
    </section>
  );
}
