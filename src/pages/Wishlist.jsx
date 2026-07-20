import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function Wishlist() {
  const { wishlist, addToCart, toggleWishlist } = useAppContext();

  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Your Wishlist</h1>
      <div className="w-16 h-px bg-gray-400 mb-10" />

      {wishlist.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="mb-6">Nothing here yet — tap the heart icon on any product to save it.</p>
          <Link
            to="/shop"
            className="inline-block border border-gray-800 px-8 py-3 text-sm tracking-widest font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
          >
            BROWSE SHOP
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
          {wishlist.map((product) => (
            <div key={product.id} className="bg-white p-8 flex flex-col">
              <Link
                to={`/product/${product.id}`}
                className="h-40 flex items-center justify-center mb-4"
              >
                <img src={product.image} alt={product.name} className="w-24 h-24 object-contain" />
              </Link>
              <h3 className="text-base font-medium mb-1">{product.name}</h3>
              <p className="text-gray-700 mb-4">${product.price.toLocaleString("en-US")}</p>
              <div className="mt-auto flex gap-2">
                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 border border-gray-800 py-2 text-xs tracking-widest font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
                >
                  ADD TO CART
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Remove from wishlist"
                  className="border border-gray-300 px-3 text-xs text-gray-500 hover:border-red-400 hover:text-red-500 transition-colors duration-300"
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
