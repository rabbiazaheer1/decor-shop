import { Link } from "react-router-dom";
import bannerDresser from "../assets/images/banners/banner-dresser.png";

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-[#f8d3bb] mx-4 md:mx-10 my-16 rounded-sm">
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="waves" width="60" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 10 Q15 0 30 10 T60 10" stroke="#f2b48c" fill="none" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#waves)" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-8 md:px-14 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="tracking-[0.3em] text-gray-500 text-sm font-medium mb-3">
            30% OFF ALL
          </p>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
            Dual Handle Cardio Bench
          </h3>
          <p className="text-2xl mb-4">ONLY $170</p>
          <div className="w-16 h-px bg-gray-600 mb-4" />
          <p className="text-gray-600 mb-8 max-w-sm leading-relaxed">
            Solid wood storage, finished by hand, built to last for years.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-gray-900 text-white px-8 py-3 text-sm tracking-widest font-medium hover:bg-black transition-colors duration-300"
          >
            SHOP NOW
          </Link>
        </div>
        <div className="flex justify-center">
          <img
            src={bannerDresser}
            alt="Dual Handle Cardio Bench"
            className="w-64 h-64 md:w-72 md:h-72 object-contain"
          />
        </div>
      </div>
    </section>
  );
}
