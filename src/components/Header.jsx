import { useEffect, useState, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Menu, X, Minus, Plus } from "lucide-react";
import { products } from "../data/products";
import { useAppContext } from "../context/AppContext";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "SHOP", to: "/shop" },
  { label: "ABOUT", to: "/about" },
  { label: "CONTACT US", to: "/contact" },
];

export default function Header() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQty,
    removeFromCart,
    handleCheckout,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    menuOpen,
    setMenuOpen,
  } = useAppContext();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) searchInputRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const goToProduct = (id) => {
    setSearchOpen(false);
    setSearchQuery("");
    navigate(`/product/${id}`);
  };

  return (
    <>
      {/*
        Header matches the original reference exactly: logo, search, cart,
        hamburger. No persistent nav bar — HOME/SHOP/ABOUT/CONTACT US only
        appear in the fullscreen menu opened by the hamburger icon below.
      */}
      <header
        className={`sticky top-0 z-40 transition-shadow duration-300 bg-[#eeeeee]/95 backdrop-blur-sm ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between py-6">
            <NavLink to="/" className="text-2xl md:text-3xl font-extrabold tracking-tight leading-none">
              <span className="bg-[#f6c9ac] px-2 py-1">Decoration</span>
              <span className="text-orange-500">.</span>
            </NavLink>

            <div className="flex items-center gap-6 relative">
              {/* search */}
              <div className="relative">
                <button
                  aria-label="Search"
                  onClick={() => setSearchOpen((v) => !v)}
                  className="hover:text-orange-500 transition-colors duration-300"
                >
                  <Search size={20} />
                </button>

                {searchOpen && (
                  <div className="absolute right-0 top-9 z-30 bg-white shadow-xl border border-gray-200 rounded-lg p-3 w-72">
                    <div className="flex items-center gap-2 border-b border-gray-300 pb-2">
                      <Search size={16} className="text-gray-400" />
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products..."
                        className="flex-1 outline-none text-sm"
                      />
                      {searchQuery && (
                        <X
                          size={14}
                          className="cursor-pointer text-gray-400"
                          onClick={() => setSearchQuery("")}
                        />
                      )}
                    </div>
                    <div className="max-h-64 overflow-y-auto mt-2">
                      {searchQuery === "" ? (
                        <p className="text-xs text-gray-400 py-3 text-center">
                          Start typing to search products
                        </p>
                      ) : filteredProducts.length === 0 ? (
                        <p className="text-xs text-gray-400 py-3 text-center">
                          No products found
                        </p>
                      ) : (
                        filteredProducts.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center gap-3 py-2 hover:bg-gray-50 rounded px-1 cursor-pointer transition-colors duration-200"
                            onClick={() => goToProduct(p.id)}
                          >
                            <img src={p.image} alt={p.name} className="w-9 h-9 object-contain shrink-0" />
                            <div className="flex-1">
                              <p className="text-xs font-medium leading-tight">{p.name}</p>
                              <p className="text-xs text-gray-500">
                                ${p.price.toLocaleString("en-US")}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* cart */}
              <div className="relative">
                <button
                  aria-label="Cart"
                  onClick={() => setCartOpen((v) => !v)}
                  className="relative hover:text-orange-500 transition-colors duration-300"
                >
                  <ShoppingBag size={20} />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>

                {cartOpen && (
                  <div className="absolute right-0 top-9 z-30 bg-white shadow-xl border border-gray-200 rounded-lg w-80 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-semibold text-sm">Your Cart ({cartCount})</p>
                      <X
                        size={16}
                        className="cursor-pointer text-gray-400"
                        onClick={() => setCartOpen(false)}
                      />
                    </div>

                    {cart.length === 0 ? (
                      <p className="text-xs text-gray-400 py-6 text-center">
                        Your cart is empty
                      </p>
                    ) : (
                      <>
                        <div className="max-h-72 overflow-y-auto flex flex-col gap-3">
                          {cart.map((item) => (
                            <div key={item.id} className="flex gap-3 items-center">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-12 h-12 object-contain shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium truncate">{item.name}</p>
                                <p className="text-xs text-gray-500 mb-1">
                                  ${item.price.toLocaleString("en-US")}
                                </p>
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => updateQty(item.id, -1)}
                                    className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 transition-colors duration-200"
                                  >
                                    <Minus size={10} />
                                  </button>
                                  <span className="text-xs w-4 text-center">{item.qty}</span>
                                  <button
                                    onClick={() => updateQty(item.id, 1)}
                                    className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 transition-colors duration-200"
                                  >
                                    <Plus size={10} />
                                  </button>
                                </div>
                              </div>
                              <X
                                size={14}
                                className="text-gray-400 cursor-pointer shrink-0 hover:text-gray-700 transition-colors duration-200"
                                onClick={() => removeFromCart(item.id)}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-gray-200 mt-4 pt-3 flex items-center justify-between">
                          <span className="text-sm font-semibold">Total</span>
                          <span className="text-sm font-semibold">
                            ${cartTotal.toLocaleString("en-US")}
                          </span>
                        </div>
                        <button
                          onClick={handleCheckout}
                          className="w-full bg-gray-900 text-white text-sm font-medium tracking-wide py-2.5 mt-3 hover:bg-black transition-colors duration-300"
                        >
                          CHECKOUT
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>

              <button
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
                className="hover:text-orange-500 transition-colors duration-300"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* fullscreen menu overlay — the only nav, matches the reference exactly */}
      {menuOpen && (
        <div className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center gap-10 md:gap-12">
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="absolute top-6 right-6 w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors duration-300"
          >
            <X size={20} />
          </button>
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wide transition-colors duration-300 ${
                  isActive ? "text-orange-500" : "hover:text-orange-500"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </>
  );
}
