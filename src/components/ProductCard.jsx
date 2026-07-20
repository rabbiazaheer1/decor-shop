import { Link } from "react-router-dom";
import { Heart, Eye, Star } from "lucide-react";
import { useAppContext } from "../context/AppContext";

/**
 * Single product card.
 * - Image + title link to the Product Details page.
 * - Wishlist icon toggles the shared wishlist (context) — does not add to cart.
 * - Quick View icon opens the shared QuickView modal (context) — does not add to cart.
 * - Only the "ADD TO CART" button calls addToCart.
 */
export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useAppContext();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="group bg-white p-8 flex flex-col transition-shadow duration-300 hover:shadow-xl">
      <div className="relative bg-white flex items-center justify-center h-44 mb-5 overflow-hidden">
        <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-28 h-28 object-contain transition-transform duration-300 ease-out group-hover:scale-110"
          />
        </Link>

        {product.sale && (
          <span className="absolute top-0 right-0 bg-orange-400 text-white text-xs font-bold w-14 h-14 rounded-full flex items-center justify-center -translate-y-2 z-10">
            SALE!
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
          className="absolute top-2 left-2 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Heart size={15} className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-600"} />
        </button>

        <button
          onClick={() => openQuickView(product)}
          aria-label="Quick view"
          className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75"
        >
          <Eye size={15} className="text-gray-600" />
        </button>
      </div>

      <div className="flex items-center gap-0.5 mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={12}
            className={i < product.rating ? "fill-orange-400 text-orange-400" : "text-gray-300"}
          />
        ))}
      </div>

      <Link to={`/product/${product.id}`}>
        <h3 className="text-base font-medium mb-1 hover:text-orange-600 transition-colors duration-200">
          {product.name}
        </h3>
      </Link>
      <p className="text-gray-700 mb-4">
        ${product.price.toLocaleString("en-US")}{" "}
        {product.oldPrice && (
          <span className="text-gray-400 line-through ml-2 text-sm">
            ${product.oldPrice.toLocaleString("en-US")}
          </span>
        )}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto border border-gray-800 py-2 text-xs tracking-widest font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
      >
        ADD TO CART
      </button>
    </div>
  );
}
