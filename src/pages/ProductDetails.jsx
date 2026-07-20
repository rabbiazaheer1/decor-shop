import { Link, useParams } from "react-router-dom";
import { Star, ArrowLeft } from "lucide-react";
import { products } from "../data/products";
import { useAppContext } from "../context/AppContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useAppContext();

  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <section className="max-w-3xl mx-auto px-6 md:px-10 py-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link to="/shop" className="text-orange-600 underline underline-offset-4">
          Back to Shop
        </Link>
      </section>
    );
  }

  const wishlisted = isWishlisted(product.id);

  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300 mb-10"
      >
        <ArrowLeft size={16} />
        Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-14 items-start">
        <div className="bg-[#f7f7f7] flex items-center justify-center h-80 md:h-[420px]">
          <img src={product.image} alt={product.name} className="w-56 h-56 object-contain" />
        </div>

        <div>
          <p className="tracking-[0.3em] text-gray-400 text-sm font-medium mb-3">
            {product.category?.toUpperCase()}
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{product.name}</h1>

          <div className="flex items-center gap-1 mb-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < product.rating ? "fill-orange-400 text-orange-400" : "text-gray-300"}
              />
            ))}
          </div>

          <p className="text-2xl mb-6">
            ${product.price.toLocaleString("en-US")}{" "}
            {product.oldPrice && (
              <span className="text-gray-400 line-through ml-2 text-base">
                ${product.oldPrice.toLocaleString("en-US")}
              </span>
            )}
          </p>

          <div className="w-16 h-px bg-gray-400 mb-6" />

          {product.description && (
            <p className="text-gray-500 leading-relaxed mb-8 max-w-md">{product.description}</p>
          )}

          <div className="flex items-center gap-4">
            <button
              onClick={() => addToCart(product)}
              className="bg-gray-900 text-white px-10 py-3.5 text-sm tracking-widest font-medium hover:bg-black transition-colors duration-300"
            >
              ADD TO CART
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`border px-6 py-3.5 text-xs tracking-widest font-medium transition-colors duration-300 ${
                wishlisted
                  ? "border-red-400 text-red-500"
                  : "border-gray-300 text-gray-600 hover:border-gray-800 hover:text-gray-900"
              }`}
            >
              {wishlisted ? "WISHLISTED" : "ADD TO WISHLIST"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
