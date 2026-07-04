import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useMotionValue, useSpring } from "framer-motion";

const banners = [
  {
    id: 1,
    title: "Refined Luxury Wear",
    subtitle:
      "Crafted for elegance. Designed for presence. Discover timeless pieces created for modern sophistication.",
    tag: "Premium Collection",
    cta: "Explore Collection",
    link: "/shop",
    image:
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=2000&q=80",
  },
  {
    id: 2,
    title: "Minimal. Modern. Timeless.",
    subtitle:
      "Luxury essentials that redefine everyday fashion with effortless style and premium craftsmanship.",
    tag: "New Arrival",
    cta: "Shop Now",
    link: "/shop",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80",
  },
  {
    id: 3,
    title: "Exclusive Summer Sale",
    subtitle:
      "Save up to 40% on selected premium collections. Limited time only.",
    tag: "Limited Offer",
    cta: "Grab Deals",
    link: "/shop",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=2000&q=80",
  },
];

const AUTO_PLAY = 7000;

export default function HeroBanner() {
  const navigate = useNavigate();

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const intervalRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // -----------------------------
  // Image Preloading
  // -----------------------------
  useEffect(() => {
    banners.forEach((banner) => {
      const img = new Image();
      img.src = banner.image;
    });
  }, []);

  // -----------------------------
  // Navigation
  // -----------------------------
  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % banners.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  }, []);

  const goToSlide = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  // -----------------------------
  // AutoPlay
  // -----------------------------
  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startAutoPlay = useCallback(() => {
    stopAutoPlay();

    intervalRef.current = setInterval(() => {
      nextSlide();
    }, AUTO_PLAY);
  }, [nextSlide, stopAutoPlay]);

  useEffect(() => {
    startAutoPlay();

    return () => stopAutoPlay();
  }, [startAutoPlay, stopAutoPlay]);

  // -----------------------------
  // Keyboard Support
  // -----------------------------
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
      }

      if (e.key === "ArrowLeft") {
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [nextSlide, prevSlide, startAutoPlay, stopAutoPlay]);

  // -----------------------------
  // Mobile Swipe Support
  // -----------------------------
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;

    if (distance > 60) {
      stopAutoPlay();
      nextSlide();
      startAutoPlay();
    }

    if (distance < -60) {
      stopAutoPlay();
      prevSlide();
      startAutoPlay();
    }
  };

  // -----------------------------
  // Animation Variants
  // -----------------------------
  const slideVariants = {
    initial: (direction) => ({
      opacity: 0,
      x: direction > 0 ? 120 : -120,
      scale: 1.08,
    }),

    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },

    exit: (direction) => ({
      opacity: 0,
      x: direction > 0 ? -120 : 120,
      scale: 1.04,
      transition: {
        duration: 0.7,
      },
    }),
  };

  const textVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };
  const mouseX = useMotionValue(0);
const mouseY = useMotionValue(0);

const rotateX = useSpring(mouseY, {
  stiffness: 120,
  damping: 20,
});

const rotateY = useSpring(mouseX, {
  stiffness: 120,
  damping: 20,
});

const handleMouseMove = (e) => {
  const { innerWidth, innerHeight } = window;

  const x = (e.clientX - innerWidth / 2) / 40;
  const y = -(e.clientY - innerHeight / 2) / 40;

  mouseX.set(x);
  mouseY.set(y);
};

  return (
 <section
  className="relative h-screen overflow-hidden bg-[#0B0B0B]"
  onMouseMove={handleMouseMove}
    onMouseEnter={stopAutoPlay}
    onMouseLeave={startAutoPlay}
    onTouchStart={handleTouchStart}
    onTouchMove={handleTouchMove}
    onTouchEnd={handleTouchEnd}
  >
    {/* Progress Bar */}
    <div className="absolute top-0 left-0 w-full h-[3px] bg-white/10 z-50">
      <motion.div
        key={current}
        className="h-full bg-[#C8A45D]"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{
          duration: AUTO_PLAY / 1000,
          ease: "linear",
        }}
      />
    </div>

    <AnimatePresence custom={direction} mode="wait">
      <motion.div
        key={current}
        custom={direction}
        variants={slideVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="absolute inset-0"
      >
        {/* Background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            scale: 1.08,
          }}
          transition={{
            duration: AUTO_PLAY / 1000,
            ease: "easeOut",
          }}
        >
          <img
            src={banners[current].image}
            alt={banners[current].title}
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Luxury Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#111111]/70 to-black/20" />

        {/* Gold Glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_25%_40%,rgba(212,175,55,.15),transparent_45%)]" />

        {/* Content */}
        <div className="relative z-20 flex items-center h-full">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-10">
           <motion.div
  style={{
    rotateX,
    rotateY,
    transformPerspective: 1200,
  }}
  className="max-w-2xl backdrop-blur-sm bg-[#0B0B0B]/10 border border-[#C8A45D]/20 rounded-2xl p-8 md:p-12"
              initial="hidden"
              animate="visible"
            >
              {/* Tag */}
              <motion.div
                custom={0}
                variants={textVariants}
                className="inline-flex items-center gap-3 mb-6"
              >
                <span className="w-10 h-px bg-[#C8A45D]" />
                <span className="uppercase tracking-[0.45em] text-xs text-[#C8A45D] font-semibold">
                  {banners[current].tag}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                custom={0.2}
                variants={textVariants}
                className="text-white text-5xl md:text-7xl font-bold leading-tight"
              >
                {banners[current].title}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                custom={0.4}
                variants={textVariants}
                className="mt-8 text-lg md:text-xl text-[#E6E0D6] leading-9 max-w-xl"
              >
                {banners[current].subtitle}
              </motion.p>

              {/* CTA */}
              <motion.div
                custom={0.6}
                variants={textVariants}
                className="mt-10 flex gap-5 flex-wrap"
              >
                <Button
                  onClick={() => navigate(banners[current].link)}
                  className="
                  group
                  relative
                  overflow-hidden
                  rounded-full
                  px-9
                  py-7
                  bg-[#C8A45D]
                  text-black
                  font-semibold
                  tracking-widest
                  uppercase
                  hover:scale-105
                  transition-all
                  duration-500
                 shadow-[0_30px_80px_rgba(200,164,93,.35)]
                  "
                >
                  <span className="relative z-10">
                    {banners[current].cta}
                  </span>

                  <span
                    className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-transparent
                    via-white/50
                    to-transparent
                    -translate-x-full
                    group-hover:translate-x-full
                    duration-700
                    transition-transform
                    "
                  />
                </Button>

                <Button
                  variant="outline"
                  className="
                  rounded-full
                  px-9
                  py-7
                  border-white/20
                  bg-white/5
                  backdrop-blur-md
                  text-white
                  hover:bg-white
                  hover:text-black
                  transition-all
                  duration-300
                  "
                >
                  Discover More
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>

    {/* Left Arrow */}
    <button
      onClick={() => {
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
      }}
      className="
      absolute
      left-8
      top-1/2
      -translate-y-1/2
      h-14
      w-14
      rounded-full
      border
      border-white/20
      bg-[#0B0B0B]/25
      backdrop-blur-md
      text-white
      hover:bg-[#C8A45D]
      hover:text-black
      transition-all
      duration-300
      z-30
      "
    >
      <ChevronLeft className="mx-auto" size={26} />
    </button>

    {/* Right Arrow */}
    <button
      onClick={() => {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
      }}
      className="
      absolute
      right-8
      top-1/2
      -translate-y-1/2
      h-14
      w-14
      rounded-full
      border
      border-white/20
      bg-[#0B0B0B]/25
      backdrop-blur-md
      text-white
      hover:bg-[#C8A45D]
      hover:text-black
      transition-all
      duration-300
      z-30
      "
    >
      <ChevronRight className="mx-auto" size={26} />
    </button>

    {/* Dots */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-40">
      {banners.map((_, index) => (
        <button
          key={index}
          onClick={() => {
            stopAutoPlay();
            goToSlide(index);
            startAutoPlay();
          }}
          className={`
            transition-all
            duration-500
            rounded-full
            ${
              current === index
                ? "w-12 h-2 bg-[#C8A45D]"
                : "w-3 h-3 bg-white/40 hover:bg-white"
            }
          `}
        />
      ))}
    </div>

    {/* Scroll Indicator */}
    <motion.div
      animate={{
        y: [0, 12, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
      className="absolute bottom-8 right-8 text-white z-40"
    >
      <ArrowDown size={26} />
    </motion.div>

    {/* Decorative Gold Lines */}
    <div className="absolute left-16 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#C8A45D]/50 to-transparent opacity-40" />
    <div className="absolute right-16 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#C8A45D]/50 to-transparent opacity-40" />
  </section>
  );
}
