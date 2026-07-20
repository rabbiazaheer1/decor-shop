import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

const categories = ["Decorative", "Furniture", "Kitchen", "Sofa", "Uncategorized"];
const PAGE_SIZE = 6;

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [search, setSearch] = useState("");
  const [activeCategories, setActiveCategories] = useState(
    categoryParam ? [categoryParam] : []
  );
  const prices = products.map((p) => p.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const [priceMax, setPriceMax] = useState(maxPrice);
  const [page, setPage] = useState(1);

  // keep the category filter in sync if the ?category= query changes
  // (e.g. clicking a different category card from the homepage)
  useEffect(() => {
    setActiveCategories(categoryParam ? [categoryParam] : []);
    setPage(1);
  }, [categoryParam]);

  const toggleCategory = (cat) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setPage(1);
  };

  const categoryCounts = useMemo(() => {
    const counts = {};
    categories.forEach((cat) => {
      counts[cat] = products.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategories.length === 0 || activeCategories.includes(p.category);
      const matchesPrice = p.price <= priceMax;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [search, activeCategories, priceMax]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="bg-[#f7f7f7]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-[280px_1fr] gap-10">
        {/* Sidebar */}
        <aside className="space-y-10">
          <div>
            <h3 className="text-2xl font-bold mb-4">Search Product</h3>
            <div className="w-16 h-px bg-gray-400 mb-5" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search products..."
              className="w-full bg-white border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900 transition-colors duration-300"
            />
            {/* Filtering is already live as you type — this button just
                keeps the original design's visual affordance. */}
            <button
              type="button"
              className="w-full bg-gray-900 text-white text-sm font-medium tracking-widest py-3 mt-3 hover:bg-black transition-colors duration-300"
            >
              SEARCH
            </button>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Filter By Category</h3>
            <div className="w-16 h-px bg-gray-400 mb-5" />
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat}>
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="flex items-center gap-2 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                      <input
                        type="checkbox"
                        checked={activeCategories.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                        className="accent-orange-500"
                      />
                      {cat}
                    </span>
                    <span className="text-xs text-orange-400">({categoryCounts[cat]})</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Filter By Price</h3>
            <div className="w-16 h-px bg-gray-400 mb-5" />
            <div className="flex items-center justify-between text-sm mb-3">
              <span>${minPrice.toLocaleString("en-US")}</span>
              <span>${priceMax.toLocaleString("en-US")}</span>
            </div>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={priceMax}
              onChange={(e) => {
                setPriceMax(Number(e.target.value));
                setPage(1);
              }}
              className="w-full accent-gray-900"
            />
            {/* Price filtering is already live via the slider above. */}
            <button
              type="button"
              className="border border-gray-800 px-8 py-2.5 text-sm tracking-widest font-medium mt-4 hover:bg-gray-900 hover:text-white transition-colors duration-300"
            >
              FILTER
            </button>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">Products</h3>
            <div className="w-16 h-px bg-gray-400 mb-5" />
            <div className="space-y-4">
              {products.slice(0, 3).map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-16 h-16 bg-white flex items-center justify-center shrink-0">
                    <img src={p.image} alt={p.name} className="w-12 h-12 object-contain" />
                  </div>
                  <div>
                    <p className="text-sm font-medium group-hover:text-orange-600 transition-colors duration-200">
                      {p.name}
                    </p>
                    <p className="text-sm text-gray-500">${p.price.toLocaleString("en-US")}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div>
          {paginated.length === 0 ? (
            <div className="bg-white py-24 text-center text-gray-400">
              No products match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
              {paginated.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center gap-3 mt-10">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-9 h-9 flex items-center justify-center text-sm font-medium transition-colors duration-200 ${
                    page === i + 1
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="w-9 h-9 flex items-center justify-center text-orange-500 hover:bg-gray-200 transition-colors duration-200"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
