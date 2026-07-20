import { Link } from "react-router-dom";
import { X, Star } from "lucide-react";
import { useAppContext } from "../context/AppContext";

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useAppContext();

  if (!quickViewProduct) return null;
  const product = quickViewProduct;

  return (
    <div
      className="fixed inset-0 z-[300] bg-black/40 flex items-center justify-center p-4"
      onClick={closeQuickView}
    >
      <div
        className="bg-white max-w-2xl w-full grid sm:grid-cols-2 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-3 right-3 w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors duration-300 z-10"
        >
          <X size={16} />
        </button>

        <div className="bg-[#f7f7f7] flex items-center justify-center p-10">
          <img src={product.image} alt={product.name} className="w-40 h-40 object-contain" />
        </div>

        <div className="p-8 flex flex-col">
          <div className="flex items-center gap-0.5 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={13}
                className={i < product.rating ? "fill-orange-400 text-orange-400" : "text-gray-300"}
              />
            ))}
          </div>

          <h3 className="text-xl font-bold mb-2">{product.name}</h3>
          <p className="text-lg mb-4">
            ${product.price.toLocaleString("en-US")}{" "}
            {product.oldPrice && (
              <span className="text-gray-400 line-through ml-2 text-sm">
                ${product.oldPrice.toLocaleString("en-US")}
              </span>
            )}
          </p>

          {product.description && (
            <p className="text-sm text-gray-500 leading-relaxed mb-6">{product.description}</p>
          )}

          <div className="mt-auto flex flex-col gap-3">
            <button
              onClick={() => {
                addToCart(product);
                closeQuickView();
              }}
              className="border border-gray-800 py-3 text-xs tracking-widest font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
            >
              ADD TO CART
            </button>
            <Link
              to={`/product/${product.id}`}
              onClick={closeQuickView}
              className="text-center text-xs tracking-widest font-medium text-gray-600 hover:text-gray-900 transition-colors duration-300 underline underline-offset-4"
            >
              VIEW FULL DETAILS
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
