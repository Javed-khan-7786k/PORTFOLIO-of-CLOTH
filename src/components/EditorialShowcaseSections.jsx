import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Plus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Sparkles,
  ShoppingBag,
} from "lucide-react";
import {
  ARCHED_COLLECTIONS,
  OCCASIONS,
  PICK_A_STYLE_CARDS,
  COLLECTIONS,
  OWNER_REELS,
  formatINR,
} from "../data/storeData";
import { RevealUp } from "./MotionPrimitives";

/**
 * 1) Equal Upright Arched Collection Cards (Five Collections. Every Occasion.)
 * Fixes uneven expanding columns with 5 equal-width framed arch portrait cards
 * plus an interactive outfit checklist drawer underneath.
 */
export function ArchedCollectionsSection({
  activeOccasion,
  onSelectOccasion,
  onFilterJump,
}) {
  const activeKey = OCCASIONS[activeOccasion] ? activeOccasion : "wedding";
  const activeDetail = OCCASIONS[activeKey];

  return (
    <section className="py-16 md:py-24 bg-[#F8F6F1]" id="occasions">
      <div className="mx-auto w-[min(1280px,100%-2rem)]">
        <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-3">
              CURATED STYLING PLAYBOOK
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
              Five Collections.{" "}
              <em className="italic font-medium text-[#8E2B25]">
                Every Occasion
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-xs md:text-sm text-[#555D69]">
            Select any silhouette arch below to inspect its head-to-toe checklist or jump straight to matching tailored garments.
          </p>
        </RevealUp>

        {/* 5 Equal Upright Arched Portrait Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
          {ARCHED_COLLECTIONS.map((col, idx) => {
            const isSelected = activeOccasion === col.key;
            return (
              <RevealUp key={col.key} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => {
                    if (OCCASIONS[col.key]) {
                      onSelectOccasion(col.key);
                    } else {
                      onFilterJump(col.filter);
                    }
                  }}
                  className="group w-full text-center cursor-pointer"
                >
                  <div
                    className={`relative aspect-[3/4] rounded-t-[999px] rounded-b-xl overflow-hidden p-1.5 transition-all duration-300 ${
                      isSelected
                        ? "bg-[#B38844] shadow-[0_18px_40px_rgba(18,25,35,0.16)] -translate-y-1.5"
                        : "bg-[#EFEAE0] border border-[#121923]/12 group-hover:border-[#B38844] group-hover:-translate-y-1"
                    }`}
                  >
                    <div className="w-full h-full rounded-t-[999px] rounded-b-lg overflow-hidden bg-[#121923]">
                      <img
                        src={col.image}
                        alt={col.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <h3
                    className={`mt-3.5 text-xs md:text-sm font-bold tracking-[0.08em] uppercase transition-colors ${
                      isSelected
                        ? "text-[#8E2B25]"
                        : "text-[#121923] group-hover:text-[#8E2B25]"
                    }`}
                  >
                    {col.title}
                  </h3>
                  <span className="text-[11px] text-[#555D69]">{col.countLabel}</span>
                </button>
              </RevealUp>
            );
          })}
        </div>

        {/* Clean Head-to-Toe Checklist Bar for Selected Arch */}
        <RevealUp>
          <div className="mt-10 rounded-2xl bg-white border border-[#121923]/10 p-6 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_12px_32px_rgba(18,25,35,0.05)]">
            <div className="max-w-md">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#8E2B25]">
                {activeDetail.kicker}
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#121923] mt-0.5 mb-1">
                {activeDetail.title}
              </h3>
              <p className="text-xs text-[#555D69] leading-relaxed">
                {activeDetail.desc}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1">
              {activeDetail.steps.map((s) => (
                <div
                  key={s.label}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] border border-[#121923]/10"
                >
                  <span className="block text-[9px] font-bold tracking-[0.12em] uppercase text-[#B38844]">
                    {s.label}
                  </span>
                  <strong className="text-xs font-semibold text-[#121923] block truncate mt-0.5">
                    {s.value}
                  </strong>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onFilterJump(activeDetail.filter)}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>{activeDetail.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </RevealUp>
      </div>
    </section>
  );
}

/**
 * 2) "Pick a Style" — Fanned Editorial Collector Cards
 * Tilted deck cards along a gentle arc that smoothly level & elevate on hover,
 * built strictly in non-neon luxury menswear suiting tones.
 */
export function PickAStyleDeck({ onSelectFilter, onQuickViewById }) {
  const [liked, setLiked] = useState({});

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="relative isolate py-16 md:py-24 bg-[#F8F6F1] overflow-hidden">
      <div className="mx-auto w-[min(1280px,100%-2rem)]">
        <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-2">
              SILHOUETTE COLLECTOR DECK
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
              Pick a <em className="italic font-medium text-[#8E2B25]">Style</em>
            </h2>
          </div>
          <p className="max-w-xs text-xs md:text-sm text-[#555D69]">
            Hover any card to inspect the silhouette straight-on, bookmark your favourite cut, or jump directly to the rack.
          </p>
        </RevealUp>

        {/* 6 Fanned Collector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-3 pt-4 pb-6 items-center">
          {PICK_A_STYLE_CARDS.map((card, idx) => {
            const isLiked = !!liked[card.id];
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 28, rotate: parseFloat(card.tilt) }}
                whileInView={{ opacity: 1, y: 0, rotate: parseFloat(card.tilt) }}
                whileHover={{ rotate: 0, y: -14, scale: 1.05, zIndex: 30 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ type: "spring", stiffness: 240, damping: 22, delay: idx * 0.04 }}
                onClick={() => onSelectFilter(card.filter)}
                style={{ backgroundColor: card.bgHex }}
                className="relative rounded-2xl overflow-hidden aspect-[3/4.3] shadow-[0_18px_36px_rgba(18,25,35,0.22)] border border-[#F7F5F0]/15 cursor-pointer flex flex-col justify-between p-3.5 text-[#F7F5F0]"
              >
                {/* Top Typography + Heart */}
                <div className="relative z-10 flex items-start justify-between gap-1">
                  <div>
                    <h3
                      className="font-display text-2xl font-bold leading-[0.9] tracking-tight uppercase"
                      style={{ color: card.accentHex }}
                    >
                      {card.title}
                    </h3>
                    <span className="text-[10px] text-[#F7F5F0]/80 font-medium block mt-1">
                      {card.subtitle}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => toggleLike(e, card.id)}
                    aria-label={`Favorite ${card.title}`}
                    className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                      isLiked
                        ? "bg-[#F7F5F0] border-[#F7F5F0] text-[#8E2B25]"
                        : "bg-black/25 border-white/25 text-white hover:border-white"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-[#8E2B25]" : ""}`} />
                  </button>
                </div>

                {/* Portrait Window */}
                <div className="relative flex-1 my-2.5 rounded-xl overflow-hidden border border-white/15 bg-black/20">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Bottom Price & Quick Action */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide">
                    {formatINR(card.price)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickViewById(card.productId);
                    }}
                    aria-label={`Quick view ${card.title}`}
                    className="w-7 h-7 rounded-full bg-[#F8F6F1] text-[#121923] hover:bg-[#B38844] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * 3) "Every collection, on the rail." — Interactive Garment Hanger Rail
 * Displays category pills above a metallic showroom rail with hanging garments
 * that gently lift & sway when hovered, revealing Quick View / Add to Bag.
 */
export function OnTheRailSection({ onQuickView, onAddToBag }) {
  const [railCat, setRailCat] = useState("jackets");

  const railTabs = [
    { key: "jackets", label: "Suits & Outerwear" },
    { key: "shirts", label: "Shirts & Knits" },
    { key: "pants", label: "Pants & Denim" },
    { key: "footwear", label: "Leather Footwear" },
    { key: "accessories", label: "Watches & Ties" },
  ];

  const railItems = COLLECTIONS.filter((item) => item.category === railCat).slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-[#EFEAE0]/60 border-y border-[#121923]/10" id="on-the-rail">
      <div className="mx-auto w-[min(1280px,100%-2rem)]">
        <RevealUp className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-2">
            SHOWROOM RACK · BRIJMANGANJ FLAGSHIP
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-6">
            Every collection,{" "}
            <em className="italic font-medium text-[#8E2B25]">on the rail.</em>
          </h2>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {railTabs.map((t) => {
              const isActive = railCat === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setRailCat(t.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#121923] border-[#121923] text-[#F7F5F0]"
                      : "bg-white border-[#121923]/15 text-[#555D69] hover:border-[#121923]"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </RevealUp>

        {/* Metallic Showroom Rail */}
        <div className="relative pt-6 pb-4">
          {/* Top Steel & Brass Rail Bar */}
          <div className="hidden md:block relative mx-auto max-w-5xl h-2 rounded-full bg-gradient-to-r from-[#121923]/30 via-[#B38844] to-[#121923]/30 shadow-sm mb-0" />

          <AnimatePresence mode="wait">
            <motion.div
              key={railCat}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto"
            >
              {railItems.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -6, rotate: 0.8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="group relative flex flex-col items-center cursor-pointer"
                  onClick={() => onQuickView(item)}
                >
                  {/* Hanger Hook & Neck */}
                  <div className="hidden md:flex flex-col items-center -mt-1 mb-0.5">
                    <div className="w-2.5 h-4 border-2 border-[#B38844] border-b-0 rounded-t-full" />
                    <div className="w-16 h-1.5 rounded-t-full bg-[#121923]" />
                  </div>

                  {/* Hanging Garment Card */}
                  <div className="w-full rounded-xl overflow-hidden bg-white border border-[#121923]/12 shadow-[0_12px_28px_rgba(18,25,35,0.08)] group-hover:border-[#B38844] transition-all">
                    <div className="relative aspect-[3/3.6] overflow-hidden bg-[#EFEAE0]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#121923]/85 text-[#B38844] text-[9px] font-bold">
                        {formatINR(item.price)}
                      </span>
                    </div>

                    <div className="p-2.5 text-center">
                      <h4 className="text-xs font-semibold text-[#121923] truncate">
                        {item.name}
                      </h4>
                      <div className="mt-1.5 flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToBag(item, "L / 40");
                          }}
                          className="w-full py-1.5 rounded-full bg-[#F8F6F1] hover:bg-[#121923] hover:text-[#F7F5F0] border border-[#121923]/12 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          + Hang in Bag
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <p className="text-center text-xs text-[#555D69] mt-6">
            Select any garment on the rail to view tailors’ fit notes or add to your bag.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * 4) "Feel the craft" — Centered Widescreen Feature Flanked by 4 Side Portraits
 */
export function FeelTheCraftSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F8F6F1]" id="craft">
      <div className="mx-auto w-[min(1280px,100%-2rem)]">
        <RevealUp className="text-center mb-10">
          <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-2">
            ATELIER HERITAGE &amp; PERSONAL TAILORING
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold">
            Feel the <em className="italic font-medium text-[#8E2B25]">craft</em>
          </h2>
        </RevealUp>

        <RevealUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
            {/* Top 2 on Mobile / Left 2 on Desktop */}
            <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EFEAE0] border border-[#121923]/10 group">
                <img
                  src="/assets/occ-office-editorial.jpg"
                  alt="Structured office tailoring"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EFEAE0] border border-[#121923]/10 group">
                <img
                  src="/assets/occ-weekend-editorial.jpg"
                  alt="Casual smart weekend menswear"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Center 1 Full-Width on Mobile / Center Feature on Desktop */}
            <div className="lg:col-span-6 relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] bg-[#121923] shadow-[0_24px_60px_rgba(18,25,35,0.2)] border border-[#B38844]/30 group">
              <img
                src="/assets/real-suits-rack.jpg"
                alt="Gaowala Mens Tailored Suits & Blazers Rack"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121923]/90 via-[#121923]/25 to-transparent" />
              <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-6 text-center text-[#F7F5F0]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121923]/80 border border-[#B38844]/60 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#B38844] mb-1.5 sm:mb-2">
                  <Sparkles className="w-3 h-3" />
                  100% Fit Guarantee · Complimentary Alterations
                </span>
                <p className="font-display text-lg sm:text-2xl md:text-3xl font-medium leading-snug">
                  Giza cotton, pure wool blends &amp; precision tailoring in Brijmanganj.
                </p>
              </div>
            </div>

            {/* Bottom 2 on Mobile / Right 2 on Desktop */}
            <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EFEAE0] border border-[#121923]/10 group">
                <img
                  src="/assets/occ-office.jpg"
                  alt="Precision suit lapel and silk tie craftsmanship"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EFEAE0] border border-[#121923]/10 group">
                <img
                  src="/assets/winter-camel.jpg"
                  alt="Camel wool layering"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href="#collections"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Shop All 25 Menswear Pieces</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </RevealUp>
      </div>
    </section>
  );
}

/**
 * 5) "Store Reels, in motion." — 5-Card 3D Coverflow Stage
 */
export function StoreReelsCoverflow() {
  const reelsList = [
    ...OWNER_REELS,
    {
      href: "https://www.instagram.com/gaowalamens/",
      img: "/assets/bundle-tuxedo.jpg",
      title: "Black-Tie Reception Drop",
      subtitle: "@gaowalamens · Watch on Instagram",
    },
  ];
  const [centerIdx, setCenterIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const total = reelsList.length;

  const getOffset = (idx) => {
    let diff = idx - centerIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="relative isolate py-16 md:py-24 bg-[#EFEAE0]" id="reels">
      <div className="mx-auto w-[min(1280px,100%-2rem)]">
        <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-2">
              @ANKITJAISWAL.__OFFICIAL · @GAOWALAMENS
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
              Store Reels,{" "}
              <em className="italic font-medium text-[#8E2B25]">in motion.</em>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <p className="text-xs text-[#555D69] max-w-xs">
              Watch Ankit Jaiswal’s latest store drops and styling tutorials directly on Instagram.
            </p>
            <button
              type="button"
              onClick={() => setCenterIdx((centerIdx - 1 + total) % total)}
              aria-label="Previous reel"
              className="w-10 h-10 rounded-full bg-white border border-[#121923]/15 hover:border-[#121923] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCenterIdx((centerIdx + 1) % total)}
              aria-label="Next reel"
              className="w-10 h-10 rounded-full bg-[#121923] text-[#F7F5F0] hover:bg-[#8E2B25] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </RevealUp>

        {/* 5-Card Coverflow */}
        <div className="relative h-[430px] sm:h-[470px] flex items-center justify-center overflow-hidden">
          {/* Mobile Overlapping Edge Controls (< md screens) */}
          <button
            type="button"
            onClick={() => setCenterIdx((centerIdx - 1 + total) % total)}
            aria-label="Previous reel"
            className="md:hidden absolute left-2 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm border border-[#121923]/20 text-[#121923] shadow-xl flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setCenterIdx((centerIdx + 1) % total)}
            aria-label="Next reel"
            className="md:hidden absolute right-2 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-[#121923]/95 backdrop-blur-sm border border-[#B38844]/60 text-[#F7F5F0] shadow-xl flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {reelsList.map((reel, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const spread = isMobile ? 115 : 175;

            return (
              <motion.div
                key={reel.title}
                animate={{
                  x: offset * spread,
                  scale: isCenter ? 1 : abs === 1 ? 0.84 : 0.7,
                  opacity: isCenter ? 1 : abs === 1 ? 0.85 : 0.55,
                  y: abs * 10,
                }}
                transition={{ type: "spring", stiffness: 230, damping: 25 }}
                style={{ zIndex: 30 - abs * 10 }}
                onClick={() => {
                  if (!isCenter) setCenterIdx(idx);
                }}
                className={`absolute w-[230px] sm:w-[270px] aspect-[9/14] rounded-2xl overflow-hidden bg-[#121923] border ${
                  isCenter
                    ? "border-[#B38844] shadow-[0_24px_60px_rgba(18,25,35,0.3)]"
                    : "border-[#F7F5F0]/15 cursor-pointer"
                }`}
              >
                <img
                  src={reel.img}
                  alt={reel.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121923] via-[#121923]/20 to-transparent" />

                {isCenter && (
                  <a
                    href={reel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Play ${reel.title}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="w-14 h-14 rounded-full bg-[#F8F6F1]/90 hover:bg-[#B38844] text-[#121923] flex items-center justify-center shadow-xl transition-colors">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </a>
                )}

                <div className="absolute bottom-4 inset-x-4 text-[#F7F5F0]">
                  <h4 className="font-display text-xl font-semibold leading-tight">
                    {reel.title}
                  </h4>
                  <span className="text-[11px] text-[#B6BCC7] block mt-0.5">
                    {reel.subtitle}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * 6) "The Signature Collection" — Curved Fan Arch Showcase with Highlighted Center Arch
 */
export function SignatureArchCarousel({ onAddToBag, onQuickView }) {
  const featured = COLLECTIONS.slice(0, 7);
  const [centerIdx, setCenterIdx] = useState(3);
  const [liked, setLiked] = useState({});
  const total = featured.length;
  const active = featured[centerIdx];

  const getOffset = (idx) => {
    let diff = idx - centerIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="relative isolate py-16 md:py-24 bg-[#F8F6F1] overflow-hidden">
      <div className="mx-auto w-[min(1280px,100%-2rem)] text-center">
        <RevealUp>
          <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-2">
            TAILORED STAPLES · SELECTED BY ANKIT JAISWAL
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-12">
            The Signature{" "}
            <em className="italic font-medium text-[#8E2B25]">Collection</em>
          </h2>
        </RevealUp>

        {/* Curved Fan of Arches */}
        <div className="relative h-[300px] sm:h-[340px] flex items-center justify-center">
          {featured.map((item, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setCenterIdx(idx)}
                animate={{
                  x: offset * 140,
                  y: abs * abs * 14,
                  rotate: offset * 6,
                  scale: isCenter ? 1.06 : 1 - abs * 0.1,
                  opacity: abs > 3 ? 0 : isCenter ? 1 : 0.72,
                }}
                transition={{ type: "spring", stiffness: 230, damping: 24 }}
                style={{ zIndex: 30 - abs * 5 }}
                className={`absolute w-[165px] sm:w-[195px] aspect-[3/4] rounded-t-[999px] rounded-b-xl overflow-hidden cursor-pointer border-2 transition-shadow ${
                  isCenter
                    ? "border-[#B38844] shadow-[0_24px_50px_rgba(18,25,35,0.2)] ring-4 ring-[#B38844]/20"
                    : "border-[#121923]/15"
                } bg-[#EFEAE0]`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            );
          })}
        </div>

        {/* Highlighted Center Arch Item Details & Controls */}
        <RevealUp className="mt-8 max-w-md mx-auto">
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#121923]">
            {active.name}
          </h3>
          <p className="text-xs text-[#555D69] mt-1">{active.fabric}</p>
          <div className="mt-2 font-bold text-lg text-[#8E2B25]">
            {formatINR(active.price)}{" "}
            <span className="text-xs text-[#555D69] line-through font-normal ml-1">
              {formatINR(active.mrp)}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setCenterIdx((centerIdx - 1 + total) % total)}
              aria-label="Previous piece"
              className="w-10 h-10 rounded-full border border-[#121923]/15 bg-white hover:border-[#121923] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onAddToBag(active, "L / 40")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setLiked((prev) => ({ ...prev, [active.id]: !prev[active.id] }))
              }
              aria-label="Favorite item"
              className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                liked[active.id]
                  ? "bg-[#8E2B25] border-[#8E2B25] text-[#F7F5F0]"
                  : "bg-white border-[#121923]/15 text-[#121923] hover:border-[#8E2B25]"
              }`}
            >
              <Heart className={`w-4 h-4 ${liked[active.id] ? "fill-current" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => onQuickView(active)}
              aria-label="Inspect piece"
              className="w-10 h-10 rounded-full border border-[#121923]/15 bg-white hover:border-[#121923] flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setCenterIdx((centerIdx + 1) % total)}
              aria-label="Next piece"
              className="w-10 h-10 rounded-full border border-[#121923]/15 bg-white hover:border-[#121923] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </RevealUp>
      </div>
    </section>
  );
}
