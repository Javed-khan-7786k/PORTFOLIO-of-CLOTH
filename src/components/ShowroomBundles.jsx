import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  ShoppingBag,
} from "lucide-react";
import { SHOWROOM_BUNDLES, formatINR } from "../data/storeData";
import { RevealUp } from "./MotionPrimitives";

/**
 * Interactive "Try the Look." Depth Stage + Itemized Ensemble Panel
 * Mirrors the depth-carousal try-on showcase paired with itemized outfit cards,
 * styled in Gaowala Mens' Alabaster, Midnight Navy, Burgundy & Champagne Gold palette.
 */
export default function ShowroomBundles({ onAddBundle }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedPieceIdx, setSelectedPieceIdx] = useState(0);
  const [likes, setLikes] = useState({
    "bundle-savile": 184,
    "bundle-bespoke": 236,
    "bundle-sport": 142,
    "bundle-trench": 129,
    "bundle-camel": 165,
  });
  const [likedIds, setLikedIds] = useState({});

  const total = SHOWROOM_BUNDLES.length;
  const active = SHOWROOM_BUNDLES[selectedIdx];
  const hotspots = active.hotspots || [];

  const handleSelect = (idx) => {
    setSelectedIdx((idx + total) % total);
    setSelectedPieceIdx(0);
  };

  const handleToggleLike = (id) => {
    const currentlyLiked = !!likedIds[id];
    setLikedIds((prev) => ({ ...prev, [id]: !currentlyLiked }));
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] || 100) + (currentlyLiked ? -1 : 1),
    }));
  };

  // Relative circular offset (-2, -1, 0, +1, +2) for crisp 5-card depth stage
  const getOffset = (idx) => {
    let diff = idx - selectedIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      className="relative isolate bg-[#EFEAE0] text-[#121923] py-16 md:py-24 border-y border-[#121923]/10"
      id="bundles"
    >
      <div className="mx-auto w-[min(1280px,100%-2rem)]">
        <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              INTERACTIVE SHOWROOM RESERVE
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
              Try the <em className="italic font-medium text-[#8E2B25]">Look.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#555D69]">
            Select any tailored silhouette below to bring it center stage, inspect individual garment pieces, and bundle the complete outfit for instant savings.
          </p>
        </RevealUp>

        <RevealUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LEFT 7 COLS: 5-Position 3D Depth Stage */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full h-[430px] sm:h-[490px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#F8F6F1] via-[#F8F6F1]/70 to-[#E5DFD2] border border-[#121923]/10">
                {SHOWROOM_BUNDLES.map((item, idx) => {
                  const offset = getOffset(idx);
                  const abs = Math.abs(offset);
                  const isCenter = offset === 0;

                  const xOffset = offset * 145;
                  const scale = isCenter ? 1 : abs === 1 ? 0.78 : 0.6;
                  const opacity = isCenter ? 1 : abs === 1 ? 0.84 : 0.48;
                  const zIndex = 30 - abs * 10;

                  return (
                    <motion.div
                      key={item.id}
                      onClick={() => handleSelect(idx)}
                      animate={{
                        x: xOffset,
                        scale,
                        opacity,
                        y: abs * 14,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 26,
                      }}
                      style={{ zIndex }}
                      className={`absolute w-[235px] sm:w-[275px] aspect-[3/4.1] rounded-2xl overflow-hidden cursor-pointer transition-shadow ${
                        isCenter
                          ? "shadow-[0_28px_60px_rgba(18,25,35,0.28)] ring-2 ring-[#B38844]"
                          : "shadow-[0_14px_30px_rgba(18,25,35,0.14)] hover:opacity-95"
                      } bg-[#121923]`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121923]/90 via-[#121923]/35 to-transparent" />
                      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-[#F7F5F0]">
                        <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#B38844]">
                          {item.tier}
                        </span>
                        {isCenter && (
                          <span className="px-2 py-0.5 rounded-full bg-[#8E2B25] text-[9px] font-bold uppercase tracking-wider">
                            Active Look
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Scrubber Controls & Dot Rail */}
              <div className="mt-5 w-full max-w-md flex items-center justify-between gap-4 px-2">
                <button
                  type="button"
                  onClick={() => handleSelect(selectedIdx - 1)}
                  aria-label="Previous look"
                  className="w-9 h-9 rounded-full bg-white border border-[#121923]/15 hover:border-[#121923] flex items-center justify-center text-[#121923] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 flex-1 justify-center">
                  {SHOWROOM_BUNDLES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      aria-label={`Select ${item.name}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        selectedIdx === idx
                          ? "w-8 bg-[#8E2B25]"
                          : "w-2.5 bg-[#121923]/20 hover:bg-[#121923]/40"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(selectedIdx + 1)}
                  aria-label="Next look"
                  className="w-9 h-9 rounded-full bg-white border border-[#121923]/15 hover:border-[#121923] flex items-center justify-center text-[#121923] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* RIGHT 5 COLS: Itemized "Bundle & Save" Checklist Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border border-[#121923]/12 p-6 md:p-7 shadow-[0_20px_50px_rgba(18,25,35,0.08)]">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#121923]/10">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#8E2B25]">
                      {active.badge}
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.h3
                        key={active.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="font-display text-2xl md:text-3xl font-semibold text-[#121923] leading-tight mt-0.5"
                      >
                        {active.name}
                      </motion.h3>
                    </AnimatePresence>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleToggleLike(active.id)}
                    aria-label="Like ensemble"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                      likedIds[active.id]
                        ? "bg-[#8E2B25] border-[#8E2B25] text-[#F7F5F0]"
                        : "bg-[#F8F6F1] border-[#121923]/15 text-[#121923] hover:border-[#8E2B25]"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        likedIds[active.id] ? "fill-[#F7F5F0]" : ""
                      }`}
                    />
                    <span>{likes[active.id]}</span>
                  </motion.button>
                </div>

                {/* Itemized Styled Pieces List */}
                <div className="py-4 space-y-2.5">
                  <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#555D69] block">
                    INCLUDED IN THIS CURATED ENSEMBLE
                  </span>

                  {active.pieces.map((piece, idx) => {
                    const spot = hotspots[idx];
                    const isFocused = selectedPieceIdx === idx;
                    return (
                      <div
                        key={piece}
                        onMouseEnter={() => setSelectedPieceIdx(idx)}
                        onClick={() => setSelectedPieceIdx(idx)}
                        className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                          isFocused
                            ? "bg-[#EFEAE0] border-[#B38844]"
                            : "bg-[#F8F6F1] border-[#121923]/10 hover:border-[#121923]/25"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#121923] shrink-0 border border-[#121923]/10">
                            <img
                              src={active.image}
                              alt={piece}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-[9px] font-bold tracking-[0.12em] uppercase text-[#8E2B25]">
                              Piece 0{idx + 1} · Ready to Fit
                            </span>
                            <p className="text-xs font-semibold text-[#121923] truncate">
                              {spot ? spot.label : piece}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {spot && (
                            <span className="text-xs font-bold text-[#121923]">
                              {spot.price}
                            </span>
                          )}
                          <span className="w-5 h-5 rounded-full bg-[#121923] text-[#B38844] flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bundle Total & CTA */}
                <div className="pt-4 border-t border-[#121923]/10 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#555D69] line-through">
                        {formatINR(active.mrp)}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#8E2B25]/10 text-[#8E2B25]">
                        Save {formatINR(active.mrp - active.price)}
                      </span>
                    </div>
                    <div className="font-display text-3xl font-bold text-[#121923]">
                      {formatINR(active.price)}
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onAddBundle(active)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add Full Look</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </RevealUp>
      </div>
    </section>
  );
}
