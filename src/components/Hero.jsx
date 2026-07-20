import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { heroSlides } from "../data/products";

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);

  const prevSlide = () =>
    setSlideIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setSlideIndex((i) => (i + 1) % heroSlides.length);

  const slide =  heroSlides[slideIndex];

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 flex">
        <div className="w-full md:w-[62%] bg-[#eeeeee]" />
        <div className="hidden md:block md:w-[38%] bg-[#f6c9ac]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-10 items-center py-6 md:py-16 min-h-[560px] md:min-h-[620px]">
          <div className="relative">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gray-400 items-center justify-center hover:bg-gray-100 transition-colors duration-300 z-10"
            >
              <ArrowLeft size={18} />
            </button>

            <p className="tracking-[0.3em] text-gray-400 text-sm font-medium mb-4">
              {slide.eyebrow}
            </p>

            <h1 className="font-sans text-4xl sm:text-5xl md:text-[3.4rem] font-bold leading-[1.15] tracking-tight mb-6 max-w-lg">
              {slide.heading[0]}
              <br />
              {slide.heading[1]}
              <span className="text-orange-500">.</span>
            </h1>

            <div className="w-16 h-px bg-gray-400 mb-6" />

            <p className="text-gray-500 mb-4 max-w-sm leading-relaxed">
              {slide.sub}
            </p>

            <p className="text-2xl mb-8">
              ONLY{" "}
              <span className="text-orange-500 font-semibold">
                ${slide.price.toLocaleString("en-US")}.00
              </span>
            </p>

            <Link
              to="/shop"
              className="inline-block border border-gray-800 px-8 py-3 text-sm tracking-widest font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
            >
              SHOP NOW
            </Link>

            <div className="flex gap-8 mt-14 text-sm text-gray-600">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors duration-300"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors duration-300"
              >
                Instagram
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors duration-300"
              >
                Twitter
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors duration-300"
              >
                YouTube
              </a>
            </div>

            <div className="flex gap-2 mt-8">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setSlideIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    i === slideIndex ? "bg-gray-900" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="relative flex justify-center items-center h-[320px] md:h-[420px]">
            {slide.badge && (
              <div className="absolute top-2 left-1/2 md:left-auto md:right-16 -translate-x-1/2 md:translate-x-0 bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 z-10">
                Save
              </div>
            )}
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.heading.join(" ")}
              className="w-84 h-84 md:w-80 md:h-80 object-contain drop-shadow-xl transition-opacity duration-300"
            />
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gray-800 items-center justify-center bg-white/60 hover:bg-white transition-colors duration-300 z-10"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
