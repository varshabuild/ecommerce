import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function CategorySection({ title, products }) {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleViewAll = () => {
    const categorySlug = title.toLowerCase().replace(/\s+/g, "-");
    navigate(`/shop?category=${categorySlug}`);
  };

  if (!products || products.length === 0) return null;

  return (
    <>
      <style>
        {`
          .hide-scroll::-webkit-scrollbar {
            display: none;
          }
          .hide-scroll {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>

      <section className="py-20 bg-gradient-to-b from-[#090909] via-[#111111] to-[#090909] overflow-hidden">
  <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase mb-1">
              CURATED COLLECTION
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">
              {title}
            </h2>
          </div>

          <button
            onClick={handleViewAll}
           className="
inline-flex
items-center
gap-2
px-5
py-2
rounded-full
border
border-[#D4AF37]
text-[#D4AF37]
font-semibold
tracking-[0.18em]
uppercase
text-xs
hover:bg-[#D4AF37]
hover:text-black
transition-all
duration-300
"
          >
            Explore Collection →
          </button>
        </div>

        {/* 🔥 PRODUCTS */}
        <div className="relative overflow-x-auto hide-scroll px-4 md:px-8">
          <div className="flex gap-8 w-max pb-3">
            {products.map((product, i) => (
              <div
                key={`${product._id || product.id}-${i}`}
                className="
      w-[290px] md:w-[320px] xl:w-[340px]
      flex-shrink-0
    "
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
