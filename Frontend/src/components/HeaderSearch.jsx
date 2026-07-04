import { Search, X, ArrowUpRight, Clock, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import api from "@/services/api";

const HeaderSearch = ({
  searchRef,
  localSearch,
  setLocalSearch,
  showSuggestions,
  setShowSuggestions,
  navigate,
}) => {
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [trending, setTrending] = useState([]);

  /* =========================
     LOAD RECENT SEARCHES
  ========================= */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recentSearches")) || [];
    setRecentSearches(saved);
  }, []);

  /* =========================
     FETCH TRENDING
  ========================= */
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await api.get("/products");
        setTrending(res.data || []);
      } catch {
        setTrending([]);
      }
    };
    fetchTrending();
  }, []);

  /* =========================
     DEBOUNCED SEARCH
  ========================= */
  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!localSearch.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        const res = await api.get(`/products?search=${localSearch}`);
        setSuggestions(res.data || []);
      } catch {
        setSuggestions([]);
      }
    }, 400);

    return () => clearTimeout(delay);
  }, [localSearch]);

  /* =========================
     SAVE RECENT
  ========================= */
  const saveRecent = (term) => {
    if (!term.trim()) return;

    let updated = [term, ...recentSearches.filter((t) => t !== term)];
    updated = updated.slice(0, 6);

    localStorage.setItem("recentSearches", JSON.stringify(updated));
    setRecentSearches(updated);
  };

  /* =========================
     SMART FILTER
  ========================= */
  const filteredSuggestions = useMemo(() => {
    const query = localSearch.toLowerCase().trim();

    return suggestions.filter((p) => {
  const regex = new RegExp(`\\b${query}\\b`, "i");

  const titleMatch = regex.test(p.title || "");
  const nameMatch = regex.test(p.name || "");
  const brandMatch = regex.test(p.brand || "");
  const categoryMatch = p.category?.toLowerCase() === query;

  return titleMatch || nameMatch || brandMatch || categoryMatch;
});
  }, [suggestions, localSearch]);
  /* =========================
     🔥 PRICE FIX (IMPORTANT)
  ========================= */
  const getDisplayPrice = (product) => {
    if (product.variants && product.variants.length > 0) {
      const prices = product.variants
        .map((v) => Number(v.price))
        .filter((p) => p > 0);

      if (prices.length > 0) {
        return `From ₹${Math.min(...prices).toLocaleString()}`;
      }
    }

    if (product.price && product.price > 0) {
      return `₹${product.price.toLocaleString()}`;
    }

    return null;
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();

    const query = localSearch.trim();
    if (!query) return;

    saveRecent(query);
    setShowSuggestions(false);

    const normalizedQuery = query.toLowerCase();

    const categoryMap = {
      men: "men",
      women: "women",
      kids: "kids",
      clothing: "clothing",
      footwear: "footwear",
      accessories: "accessories",
      "new arrivals": "new-arrivals",
      trending: "trending",
    };

    if (categoryMap[normalizedQuery]) {
      navigate(`/shop?category=${categoryMap[normalizedQuery]}`);
    } else {
      navigate(`/shop?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div ref={searchRef} className="w-full md:flex-1 md:max-w-xl relative">
      {/* INPUT */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <Input
  placeholder="Search luxury collections..."
  value={localSearch}
  onChange={(e) => {
    setLocalSearch(e.target.value);
    setShowSuggestions(true);
  }}
  onFocus={() => setShowSuggestions(true)}
  className="
  h-14
  rounded-2xl
  bg-[#0B0B0B]/90
  backdrop-blur-xl
  border border-[#C8A45D]/20
  text-white
  placeholder:text-gray-500
  pl-6
  pr-24
  text-[15px]
  shadow-[0_20px_60px_rgba(0,0,0,.45)]
  transition-all
  duration-300
  focus:border-[#C8A45D]
  focus:ring-4
  focus:ring-[#C8A45D]/20
"
/>

        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
          {localSearch && (
            <button
              type="button"
              onClick={() => setLocalSearch("")}
              className="p-2 text-[var(--text-accent)]"
            >
              <X size={16} />
            </button>
          )}

         <button
  type="submit"
  className="
  absolute
  right-2
  top-1/2
  -translate-y-1/2
  h-10
  w-10
  rounded-xl
  bg-gradient-to-br
  from-[#C8A45D]
  to-[#E2C27B]
  text-black
  flex
  items-center
  justify-center
  shadow-[0_10px_30px_rgba(200,164,93,.35)]
  hover:scale-105
  transition-all
  duration-300
"
>
  <Search size={18} />
</button>
        </div>
      </form>

      {/* DROPDOWN */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
           className="
absolute
top-full
left-0
right-0
mt-4
rounded-3xl
overflow-hidden
border
border-[#C8A45D]/15
bg-[#0B0B0B]/95
backdrop-blur-2xl
shadow-[0_40px_120px_rgba(0,0,0,.65)]
"
          >
            <div className="p-3 space-y-3">
              {/* RECENT */}
              {!localSearch && recentSearches.length > 0 && (
                <>
                  <p className="text-[11px]
uppercase
tracking-[0.35em]
text-[#C8A45D]
font-semibold text-[var(--text-accent)] uppercase">
                    Recent Searches
                  </p>
                  {recentSearches.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setLocalSearch(term);

                        const normalizedTerm = term.toLowerCase().trim();

                        const categoryMap = {
                          men: "men",
                          women: "women",
                          kids: "kids",
                          clothing: "clothing",
                          footwear: "footwear",
                          accessories: "accessories",
                          "new arrivals": "new-arrivals",
                          trending: "trending",
                        };

                        if (categoryMap[normalizedTerm]) {
                          navigate(
                            `/shop?category=${categoryMap[normalizedTerm]}`,
                          );
                        } else {
                          navigate(`/shop?search=${encodeURIComponent(term)}`);
                        }

                        setShowSuggestions(false);
                      }}
                      className="
flex
items-center
gap-4
w-full
rounded-xl
px-4
py-3
text-gray-300
hover:bg-[#181818]
hover:text-white
transition-all
duration-300
"
                    >
                      <Clock size={14} /> {term}
                    </button>
                  ))}
                </>
              )}

              {/* TRENDING */}
              {!localSearch && trending.length > 0 && (
                <>
                  <p className="text-xs font-black text-[var(--text-accent)] uppercase">
                    Trending
                  </p>
                  {trending.slice(0, 5).map((p) => (
                    <button
                      key={p._id}
                      onClick={() => navigate(`/product/${p._id}`)}
                      className="
group
flex
items-center
gap-4
rounded-xl
px-4
py-3
hover:bg-[#181818]
transition-all
duration-300
"
                    >
                      <TrendingUp size={14} />
                      <span className="text-sm font-semibold">{p.title}</span>
                    </button>
                  ))}
                </>
              )}

              {/* SEARCH RESULTS */}
              {localSearch && (
                <>
                  <p className="text-xs font-black text-[var(--text-accent)] uppercase">
                    Results
                  </p>

                  {filteredSuggestions.map((product) => (
                    <button
                      key={product._id}
                      onClick={() => {
                        saveRecent(localSearch);
                        navigate(`/product/${product._id}`);
                        setShowSuggestions(false);
                      }}
                      className="
group
flex
items-center
gap-5
rounded-2xl
border
border-transparent
px-4
py-4
hover:border-[#C8A45D]/20
hover:bg-[#141414]
hover:shadow-[0_15px_40px_rgba(200,164,93,.12)]
transition-all
duration-300
"
                    >
                      {/* IMAGE */}
                      <div className="w-16
h-16
rounded-xl
bg-[#181818]
border
border-[#C8A45D]/15
overflow-hidden bg-[var(--card-bg)] border rounded overflow-hidden">
                        <img
                          src={product.images?.[0]?.url}
                          className="w-full h-full object-cover"
                          alt={product.title}
                        />
                      </div>

                      {/* TEXT */}
                      <div className="flex-1 text-left">
                        <p className="text-sm font- bold text-black truncate">
                          {product.title}
                        </p>

                        {/* ✅ FIXED PRICE */}
                        {getDisplayPrice(product) && (
                          <p className="text-xs text-[var(--text-accent)] font-semibold">
                            {getDisplayPrice(product)}
                          </p>
                        )}
                      </div>

                      <ArrowUpRight size={14} />
                    </button>
                  ))}
                </>
              )}
            </div>

            {/* VIEW ALL */}
            {localSearch && (
              <button
                onClick={handleSearchSubmit}
                className="w-full bg-[#f7edd9] p-3 text-sm font-bold text-black"
              >
                View all results for "{localSearch}"
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HeaderSearch;
