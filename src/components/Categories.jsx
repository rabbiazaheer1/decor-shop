import { Link } from "react-router-dom";
import category1 from "../assets/images/categories/category-1.png";
import category2 from "../assets/images/categories/category-2.png";
import category3 from "../assets/images/categories/category-3.png";

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-2 gap-6">
      <div className="group relative bg-gray-200 h-[420px] flex items-center justify-center overflow-hidden rounded-sm">
        <Link to="/shop" className="absolute inset-0 flex items-center justify-center">
          <img
            src={category1}
            alt="New arrivals collection"
            className="w-100 h-67 object-contain opacity-80 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none" />
        <div className="absolute bottom-8 left-8 bg-[#f6c9ac] px-8 py-8 max-w-xs">
          <h3 className="text-2xl font-bold leading-snug mb-4">
            New Arrivals In
            <br />
            My Idea Decoration
          </h3>
          <Link
            to="/shop"
            className="text-sm font-medium border-b border-gray-800 pb-0.5 hover:border-orange-500 hover:text-orange-600 transition-colors duration-300"
          >
            View More
          </Link>
        </div>
      </div>

      <div className="grid grid-rows-2 gap-6">
        <div className="group relative bg-gray-100 h-[195px] flex items-center justify-center overflow-hidden rounded-sm">
          <Link to="/shop?category=Furniture" className="absolute inset-0 flex items-center justify-center">
            <img
              src={category2}
              alt="Decoration Folks category"
              className="w-100 h-44 object-contain opacity-70 transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none" />
          <div className="absolute bottom-0 left-0 bg-[#f6c9ac] px-6 py-5">
            <h4 className="text-lg font-bold mb-2">
              Decoration
              <br />
              Folks
            </h4>
            <Link
              to="/shop?category=Furniture"
              className="text-sm font-medium border-b border-gray-800 pb-0.5 hover:border-orange-500 hover:text-orange-600 transition-colors duration-300"
            >
              Shop Now
            </Link>
          </div>
        </div>

        <div className="group relative bg-gray-100 h-[195px] flex items-center justify-center overflow-hidden rounded-sm">
          <Link to="/shop?category=Decorative" className="absolute inset-0 flex items-center justify-center">
            <img
              src={category3}
              alt="Decoration Maniacs category"
              className="w-100 h-44 object-contain opacity-70 transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none" />
          <div className="absolute bottom-0 left-0 bg-[#f6c9ac] px-6 py-5">
            <h4 className="text-lg font-bold mb-2">
              Decoration
              <br />
              Maniacs
            </h4>
            <Link
              to="/shop?category=Decorative"
              className="text-sm font-medium border-b border-gray-800 pb-0.5 hover:border-orange-500 hover:text-orange-600 transition-colors duration-300"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
