import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import ProductCard from "@/components/ProductCard";

export default function TopDeals({ products: manualProducts }) {
  const { items, status, error } = useSelector((state) => state.products);

  const baseProducts =
    manualProducts && manualProducts.length > 0 ? manualProducts : items;

  const displayProducts = useMemo(() => {
    if (!baseProducts || baseProducts.length === 0) return [];
    return [...baseProducts].sort(() => Math.random() - 0.5).slice(0, 8);
  }, [baseProducts]);

  if (status === "loading" && displayProducts.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center justify-center bg-[#F4E7D0]">
        <Loader2 className="h-8 w-8 animate-spin text-[var(--primary)] mb-2" />
        <p className="text-[#594724] animate-pulse">
          Fetching premium deals...
        </p>
      </div>
    );
  }

  if (status === "failed" && displayProducts.length === 0) {
    return (
      <div className="py-10 text-center text-red-600 bg-[#F4E7D0]">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (displayProducts.length === 0) return null;

  return (
    <section className="py-16 bg-black">
      <div className="max-w-[1500px] mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
        <div className="text-center max-w-3xl mx-auto mb-16">

    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#C9A227]/30 bg-[#181818] text-[#C9A227] uppercase tracking-[0.35em] text-[11px] font-semibold">

        <Sparkles size={14}/>
        Editor's Choice

    </span>

    <h2 className="mt-7 text-5xl font-black tracking-tight text-white">

        Crafted For
        <span className="text-[#D4AF37]"> Exceptional Style</span>

    </h2>

    <p className="mt-6 text-gray-400 text-lg leading-8">

        Discover timeless essentials designed with
        uncompromising quality, refined craftsmanship,
        and premium materials.

    </p>

</div>
        </div>

        <div className="grid grid-cols-2
md:grid-cols-3
xl:grid-cols-4
2xl:grid-cols-5
gap-8">
          {displayProducts.map((product, index) => (
            <TopDealCard
              key={product?._id || product?.id || index}
              product={product}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TopDealCard({ product, index }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const variants = Array.isArray(product?.variants) ? product.variants : [];
  const hasVariants = variants.length > 0;

  const firstAvailableVariant =
    variants.find((v) => Number(v.stock) > 0) || variants[0] || null;

  const [selectedVariant, setSelectedVariant] = useState(firstAvailableVariant);

  const name = product?.title || product?.name || "Product";
  const productId = product?._id || product?.id;
  const category = product?.category || "Fashion";
const brand = product?.brand || "Premium";
const isTrending = product?.trending || product?.isTrending || product?.featured;

  const price = hasVariants
    ? Number(selectedVariant?.price || 0)
    : Number(product?.price || product?.selling_price || 0);

  const originalPrice = Number(product?.original_price || price);

  let image = "/placeholder.png";
  if (Array.isArray(product?.images) && product.images.length > 0) {
    const firstImage = product.images[0];
    image = typeof firstImage === "object" ? firstImage.url : firstImage;
  } else {
    image = product?.image_url || product?.image || "/placeholder.png";
  }

  const availableStock = hasVariants
    ? Number(selectedVariant?.stock || 0)
    : Number(product?.stock ?? product?.quantity ?? 0);

  const isOutOfStock = availableStock <= 0;

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      return;
    }

    if (!productId) {
      toast.error("Invalid product");
      return;
    }

    if (hasVariants && !selectedVariant) {
      toast.error("Please select a size");
      return;
    }

    if (isOutOfStock) {
      toast.error("This item is out of stock");
      return;
    }

    dispatch(
      addToCart({
        productId,
        variantId: hasVariants ? selectedVariant._id : null,
        quantity: 1,
        stock: availableStock,
      }),
    )
      .unwrap()
      .then(() => {
        toast.success(`${name} added to cart`);
      })
      .catch((err) => {
        toast.error(err || "Failed to add to cart");
      });
  };

  return (
    <motion.div
  onClick={() => productId && navigate(`/product/${productId}`)}
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: index * 0.05 }}
  className="group cursor-pointer relative overflow-hidden rounded-[28px] bg-[#161616] border border-[#262626] p-5 shadow-[0_20px_45px_rgba(0,0,0,.45)] hover:shadow-2xl hover:-translate-y-3
hover:scale-[1.02] transition-all duration-300 flex flex-col"
>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.16),transparent_45%)] transition duration-500 pointer-events-none" />

      <div className="relative h-60 bg-[#101010] mb-4 overflow-hidden flex items-center justify-center rounded-xl">
        {originalPrice > price && (
          <span className="absolute top-3 left-3 bg-[#151512] text-[var(--primary)] text-[10px] font-bold tracking-widest uppercase px-3 py-1 z-10">
            LIMITED EDITION
          </span>
        )}

        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "/placeholder.png";
          }}
        />
      </div>

      <div className="relative space-y-3 text-center">
        <h3
          className="font-bold tracking-wide text-lg text-[#151512] line-clamp-1"
          title={name}
        >
          {name}
        </h3>

        <div className="flex items-center justify-center gap-2">
          <span className="text-lg font-bold text-[var(--primary)]">
            ₹{price.toLocaleString("en-IN")}
          </span>

          {originalPrice > price && (
            <span className="text-sm text-[#8A6A2F]/70 line-through">
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
            
          )}
          <p className="text-xs text-gray-500 mt-1">
Inclusive of all taxes
</p>
        </div>

        {hasVariants && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {variants.map((variant) => {
              const isOut = Number(variant.stock) <= 0;
              const isActive = selectedVariant?._id === variant._id;

              return (
                <button
                  key={variant._id || variant.size}
                  type="button"
                  disabled={isOut}
                  onClick={() => !isOut && setSelectedVariant(variant)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-semibold transition ${
                    isOut
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : isActive
                        ? "bg-[#151512] text-[var(--primary)]"
                        : "bg-[#161616] border border-gray-300 text-[#151512] hover:shadow-[0_0_40px_rgba(212,175,55,.18)]"
                  }`}
                >
                  {variant.size}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="relative mt-auto pt-6 flex justify-center">
        <Button
         onClick={(e) => {
  e.stopPropagation();
  handleAddToCart();
}}
          disabled={isOutOfStock}
          className={`w-full h-11 rounded-lg font-semibold text-sm transition-all ${
            isOutOfStock
              ? " cursor-not-allowed"
              : "!bg-[#151512] !text-[var(--primary)] hover:bg-[#c49d2e]"
          }`}
        >
          <div className="flex items-center justify-center gap-2 ">
            <ShoppingCart className="h-5 w-5" />
            <span>{isOutOfStock ? "Out of Stock" : "Secure Checkout"}</span>
          </div>
        </Button>
      </div>
    </motion.div>
  );
}
