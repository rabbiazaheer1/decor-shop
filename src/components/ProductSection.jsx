import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductSection() {
  return (
    <section className="bg-[#f7f7f7] py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center mb-12">
        <p className="tracking-[0.3em] text-gray-400 text-sm font-medium mb-3">
          NEW ARRIVALS
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Featured Living Room Picks
        </h2>
        <div className="w-16 h-px bg-gray-400 mx-auto" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <Link
          to="/shop"
          className="inline-block border border-gray-800 px-8 py-3 text-sm tracking-widest font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
        >
          VIEW ALL PRODUCTS
        </Link>
      </div>
    </section>
  );
}
