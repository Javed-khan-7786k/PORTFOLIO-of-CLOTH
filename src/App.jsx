import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Plus,
  Minus,
  Check,
  ChevronDown,
  MapPin,
} from "lucide-react";

import HeroSection from "./components/HeroSection";
import { RevealUp } from "./components/MotionPrimitives";
import {
  ArchedCollectionsSection,
  PickAStyleDeck,
  OnTheRailSection,
  FeelTheCraftSection,
  StoreReelsCoverflow,
  SignatureArchCarousel,
} from "./components/EditorialShowcaseSections";

const ShowroomBundles = lazy(() => import("./components/ShowroomBundles"));
const MapContactSection = lazy(() => import("./components/MapContactSection"));
import {
  COLLECTIONS,
  SIZE_TABLES,
  FAQS,
  formatINR,
} from "./data/storeData";

const FILTER_TABS = [
  { key: "all", label: "All Items (25)" },
  { key: "shirts", label: "Shirts & Knitwear (5)" },
  { key: "pants", label: "Pants & Jeans (4)" },
  { key: "jackets", label: "Jackets & Suits (6)" },
  { key: "footwear", label: "Footwear (3)" },
  { key: "accessories", label: "Watches & Acc (7)" },
];

const SIZES = ["M / 38", "L / 40", "XL / 42", "32 Waist", "UK 8 / Std"];

const MARQUEE_ITEMS = [
  "DRESS SHIRTS & KNITWEAR",
  "TAILORED SUITS & BLAZERS",
  "SELVEDGE DENIM & CHINOS",
  "HERITAGE OUTERWEAR",
  "BRIJMANGANJ FLAGSHIP",
  "COMPLIMENTARY TAILORING",
  "FREE PORTFOLIO SHOOT",
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeOccasion, setActiveOccasion] = useState("wedding");
  const [activeSizeCat, setActiveSizeCat] = useState("shirts");
  const [chestInput, setChestInput] = useState(40);
  const [waistInput, setWaistInput] = useState(32);
  const [fitRecommendation, setFitRecommendation] = useState(
    "Top: L (40) · Bottom: 32 Waist"
  );
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState([]);
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [modalSize, setModalSize] = useState("L / 40");
  const [toastMsg, setToastMsg] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return COLLECTIONS;
    return COLLECTIONS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const bagCount = useMemo(
    () => bag.reduce((sum, item) => sum + item.qty, 0),
    [bag]
  );

  const bagTotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.price * item.qty, 0),
    [bag]
  );

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 3000);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const showToast = (msg) => setToastMsg(msg);

  const addToBag = (product, size) => {
    setBag((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id && i.size === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
    showToast(`Added "${product.name}" (${size}) to Bag`);
  };

  const updateQty = (index, delta) => {
    setBag((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromBag = (index) => {
    setBag((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCalculateFit = () => {
    const chest = Number(chestInput) || 40;
    const waist = Number(waistInput) || 32;

    let topSize = "L (40)";
    if (chest <= 37) topSize = "S (36)";
    else if (chest <= 39) topSize = "M (38)";
    else if (chest <= 41) topSize = "L (40)";
    else if (chest <= 43) topSize = "XL (42)";
    else topSize = "XXL (44)";

    let bottomSize = "32 Waist";
    if (waist <= 30) bottomSize = "30 Waist";
    else if (waist <= 32) bottomSize = "32 Waist";
    else if (waist <= 34) bottomSize = "34 Waist";
    else bottomSize = "36 Waist";

    const result = `Top: ${topSize} · Bottom: ${bottomSize}`;
    setFitRecommendation(result);
    showToast(`Recommended fit: ${topSize} & ${bottomSize}`);
  };

  const jumpToCollectionFilter = (filterKey) => {
    setActiveFilter(filterKey);
    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuickViewById = (id) => {
    const found = COLLECTIONS.find((c) => c.id === id) || COLLECTIONS[0];
    setQuickViewItem(found);
    setModalSize("L / 40");
  };

  const currentSizeTable = SIZE_TABLES[activeSizeCat];

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#121923]">
      {/* Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-[#B38844] to-[#8E2B25] z-[85] pointer-events-none"
      />

      {/* Floating Editorial Pill Navigation */}
      <header className="fixed top-4 inset-x-0 z-[70] px-3 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-6xl px-4 sm:px-6 py-2.5 rounded-full bg-[#F8F6F1]/92 backdrop-blur-md border border-[#121923]/12 shadow-[0_12px_32px_rgba(18,25,35,0.12)] flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-2.5 leading-none shrink-0">
            <span className="w-8 h-8 rounded-full bg-[#121923] text-[#B38844] font-display font-bold text-lg grid place-items-center">
              G
            </span>
            <span className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold tracking-[0.12em] text-[#121923]">
                GAOWALA
              </span>
              <span className="text-[9px] font-semibold tracking-[0.16em] uppercase text-[#8E2B25]">
                Men&apos;s Atelier
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold tracking-wide text-[#121923]">
            <a href="#occasions" className="hover:text-[#8E2B25] transition-colors">
              Occasions
            </a>
            <a href="#bundles" className="hover:text-[#8E2B25] transition-colors">
              Try the Look
            </a>
            <a href="#on-the-rail" className="hover:text-[#8E2B25] transition-colors">
              On the Rail
            </a>
            <a href="#collections" className="hover:text-[#8E2B25] transition-colors">
              Shop (25)
            </a>
            <a href="#reels" className="hover:text-[#8E2B25] transition-colors">
              Reels
            </a>
            <a href="#contact" className="hover:text-[#8E2B25] transition-colors">
              Map &amp; Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Open Shopping Bag"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#121923]/15 bg-white hover:border-[#121923] text-xs font-semibold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#8E2B25] text-[#F7F5F0] text-[10px] font-bold">
                {bagCount}
              </span>
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-xs font-semibold transition-colors"
            >
              <span>Visit the Store</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden w-9 h-9 rounded-full border border-[#121923]/15 bg-white grid place-items-center cursor-pointer"
            >
              <motion.span
                animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid place-items-center"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </motion.span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (Circular Motion Reveal from Hamburger Icon) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 36px) 38px)", opacity: 0.92 }}
            animate={{ clipPath: "circle(155% at calc(100% - 36px) 38px)", opacity: 1 }}
            exit={{ clipPath: "circle(0% at calc(100% - 36px) 38px)", opacity: 0.92 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-[#121923] text-[#F7F5F0] pt-28 pb-10 px-8 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              {[
                ["#occasions", "Five Collections"],
                ["#bundles", "Try the Look"],
                ["#on-the-rail", "On the Rail"],
                ["#collections", "Shop All (25)"],
                ["#reels", "Store Reels"],
                ["#contact", "Map & Contact Info"],
              ].map(([href, label], idx) => (
                <motion.a
                  key={href}
                  href={href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.14 + idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-3xl font-semibold border-b border-[#F7F5F0]/15 pb-3"
                >
                  {label}
                </motion.a>
              ))}
            </div>
            <div className="text-sm text-[#B6BCC7]">
              <p className="mb-1">Curated by Ankit Jaiswal · Brijmanganj</p>
              <a
                href="https://www.instagram.com/gaowalamens/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B38844] font-semibold"
              >
                @gaowalamens on Instagram ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 01 · EDITORIAL HERO WITH DOWN-TO-UP & MIDDLE-OPEN ONE-BY-ONE REVEAL */}
        <HeroSection />

        {/* MARQUEE RIBBON (Matching Saree Reference Strip in Midnight Navy) */}
        <div className="bg-[#121923] border-y border-[#B38844]/30 py-3 overflow-hidden select-none">
          <div className="animate-marquee text-[11px] font-bold tracking-[0.18em] text-[#F7F5F0]/90 uppercase">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, idx) => (
              <span key={`${txt}-${idx}`} className="inline-flex items-center gap-6 px-6 shrink-0">
                <span>{txt}</span>
                <span className="text-[#B38844]">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* 02 · FIVE COLLECTIONS. EVERY OCCASION (Equal Upright Arched Portraits) */}
        <ArchedCollectionsSection
          activeOccasion={activeOccasion}
          onSelectOccasion={setActiveOccasion}
          onFilterJump={jumpToCollectionFilter}
        />

        {/* 03 · TRY THE LOOK (5-Model 3D Depth Stage + Itemized Bundle Panel) */}
        <Suspense fallback={<div className="h-[520px] bg-[#EFEAE0]" />}>
          <ShowroomBundles
            onAddBundle={(b) => {
              addToBag(b, b.size);
              setBagOpen(true);
            }}
          />
        </Suspense>

        {/* 04 · PICK A STYLE (Fanned Editorial Collector Cards — Non-Neon Suiting Colors) */}
        <PickAStyleDeck
          onSelectFilter={jumpToCollectionFilter}
          onQuickViewById={handleQuickViewById}
        />

        {/* 05 · EVERY COLLECTION, ON THE RAIL (Interactive Hanger Rack) */}
        <OnTheRailSection
          onQuickView={(item) => {
            setQuickViewItem(item);
            setModalSize("L / 40");
          }}
          onAddToBag={addToBag}
        />

        {/* 06 · TAILORED FOR EVERY OCCASION (Complete 25-Item Interactive Shop) */}
        <section className="py-16 md:py-24 bg-[#EFEAE0]/50" id="collections">
          <div className="mx-auto w-[min(1280px,100%-2rem)]">
            <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
              <div>
                <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-3">
                  25 CURATED PIECES · READY TO STYLE
                </span>
                <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
                  Tailored for presence.{" "}
                  <em className="italic font-medium text-[#8E2B25]">Styled every day.</em>
                </h2>
              </div>
              <p className="max-w-md text-sm md:text-base text-[#555D69]">
                Filter across shirts, trousers, blazers, outerwear, footwear, and accessories. Every garment carries complimentary alteration support.
              </p>
            </RevealUp>

            <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="Filter Collections">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold border transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#121923] border-[#121923] text-[#F7F5F0]"
                        : "bg-white border-[#121923]/12 text-[#555D69] hover:border-[#121923] hover:text-[#121923]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {filteredProducts.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.025, 0.2), ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    setQuickViewItem(item);
                    setModalSize("L / 40");
                  }}
                  className="group relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[3/4.2] sm:aspect-[3/4] bg-[#121923] border border-[#121923]/12 shadow-[0_14px_32px_rgba(18,25,35,0.12)] cursor-pointer hover:-translate-y-1 transition-transform duration-300"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121923]/95 via-[#121923]/35 to-transparent" />

                  <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#121923]/85 backdrop-blur-sm border border-[#B38844]/40 text-[#B38844] text-[8px] sm:text-[10px] font-bold tracking-[0.08em] sm:tracking-[0.1em] uppercase">
                    {item.badge}
                  </span>
                  <span className="absolute top-2 right-2 sm:top-3 sm:right-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#8E2B25] text-[#F7F5F0] text-[8px] sm:text-[10px] font-bold">
                    {item.discount}
                  </span>

                  <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4 text-[#F7F5F0]">
                    <span className="hidden sm:block text-[10px] font-bold tracking-[0.12em] uppercase text-[#B38844] mb-0.5">
                      {item.categoryLabel}
                    </span>
                    <h3 className="font-display text-sm sm:text-xl font-semibold leading-tight mb-0.5 sm:mb-1 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="hidden sm:block text-[11px] text-[#B6BCC7] truncate mb-3">{item.fabric}</p>

                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mt-1.5 sm:mt-0">
                      <div className="leading-none">
                        <span className="text-xs sm:text-base font-bold text-[#F7F5F0]">
                          {formatINR(item.price)}
                        </span>
                        <span className="text-[10px] sm:text-[11px] text-[#B6BCC7] line-through ml-1 sm:ml-1.5">
                          {formatINR(item.mrp)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToBag(item, "L / 40");
                        }}
                        className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#F8F6F1] hover:bg-[#B38844] text-[#121923] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        + Bag
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 07 · FEEL THE CRAFT (Centered Feature Flanked by 4 Editorial Frames) */}
        <FeelTheCraftSection />

        {/* 08 · STORE REELS, IN MOTION (5-Card 3D Perspective Coverflow Stage) */}
        <StoreReelsCoverflow />

        {/* 09 · THE SIGNATURE COLLECTION (Curved Arch Fan Spotlight Carousel) */}
        <SignatureArchCarousel
          onAddToBag={addToBag}
          onQuickView={(item) => {
            setQuickViewItem(item);
            setModalSize("L / 40");
          }}
        />

        {/* 10 · PRO TATTOO STUDIO & FREE PORTFOLIO SHOOT */}
        <section className="py-16 md:py-24 bg-[#121923] text-[#F7F5F0]" id="studio">
          <div className="mx-auto w-[min(1280px,100%-2rem)]">
            <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#B38844] mb-3">
                  IN-STORE EXCLUSIVE SERVICES
                </span>
                <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
                  Pro Tattoo Studio &amp;
                  <br />
                  <em className="italic font-medium text-[#B38844]">Free Portfolio Shoot</em>
                </h2>
              </div>
              <p className="max-w-md text-sm md:text-base text-[#B6BCC7]">
                Experience custom tattoo artistry and complimentary styling photography right inside our Brijmanganj flagship.
              </p>
            </RevealUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <RevealUp className="p-7 md:p-9 rounded-2xl bg-[#1B2432] border border-[#F7F5F0]/15 flex flex-col">
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#B38844] mb-3">
                  01 / STUDIO INK
                </span>
                <h3 className="font-display text-3xl font-semibold mb-3">
                  In-House Professional Tattoo Artist
                </h3>
                <p className="text-sm text-[#B6BCC7] mb-5">
                  From minimalist fine-line symbols and custom script lettering to bold forearm sleeves — performed in a clean, sterile studio setup using single-use needles.
                </p>
                <ul className="space-y-2 mb-7 text-sm">
                  {[
                    "100% Sterile, Single-Use Cartridges",
                    "Custom Script, Minimalist & Sleeve Work",
                    "Walk-In Consultation Available Daily",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#B38844]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-auto self-start px-6 py-3 rounded-full bg-[#B38844] hover:bg-[#F7F5F0] text-[#121923] text-xs font-bold transition-colors"
                >
                  Find Tattoo Studio on Map →
                </a>
              </RevealUp>

              <RevealUp delay={0.08} className="p-7 md:p-9 rounded-2xl bg-[#1B2432] border border-[#F7F5F0]/15 flex flex-col">
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#B38844] mb-3">
                  02 / COMPLIMENTARY PERK
                </span>
                <h3 className="font-display text-3xl font-semibold mb-3">
                  Free Portfolio &amp; Reel Shoot
                </h3>
                <p className="text-sm text-[#B6BCC7] mb-5">
                  Step into your newly tailored shirt, jacket, or 3-piece suit and receive a complimentary editorial portrait and short-form styling reel shot right inside our store.
                </p>
                <ul className="space-y-2 mb-7 text-sm">
                  {[
                    "Included Free with Outfit Purchases",
                    "Guided Posing & Lighting Setup",
                    "Ready-to-Post Portraits for Your Socials",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#B38844]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-auto self-start px-6 py-3 rounded-full bg-[#B38844] hover:bg-[#F7F5F0] text-[#121923] text-xs font-bold transition-colors"
                >
                  Visit Store for Free Shoot →
                </a>
              </RevealUp>
            </div>
          </div>
        </section>

        {/* 11 · INTERACTIVE SIZE & FIT GUIDE */}
        <section className="py-16 md:py-24 bg-[#F8F6F1]" id="size-guide">
          <div className="mx-auto w-[min(1280px,100%-2rem)]">
            <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-3">
                  TAILOR-GRADE PRECISION
                </span>
                <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
                  Size &amp; Fit{" "}
                  <em className="italic font-medium text-[#8E2B25]">Guide</em>
                </h2>
              </div>
              <p className="max-w-md text-sm md:text-base text-[#555D69]">
                Compare exact measurements or use our quick Fit Finder below before visiting our showroom.
              </p>
            </RevealUp>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <RevealUp className="lg:col-span-8 bg-white border border-[#121923]/12 rounded-2xl p-6 md:p-7 shadow-[0_14px_36px_rgba(18,25,35,0.06)]">
                <div className="flex flex-wrap gap-2 mb-5">
                  {[
                    ["shirts", "Shirts & Polos"],
                    ["jackets", "Jackets & Suits"],
                    ["pants", "Pants & Denim"],
                    ["footwear", "Footwear"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveSizeCat(key)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        activeSizeCat === key
                          ? "bg-[#121923] border-[#121923] text-[#F7F5F0]"
                          : "border-[#121923]/15 text-[#555D69] hover:border-[#121923]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F8F6F1]">
                        {currentSizeTable.headers.map((h) => (
                          <th
                            key={h}
                            className="py-3 px-3.5 text-[11px] font-bold uppercase tracking-wider text-[#555D69] border-b border-[#121923]/10"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {currentSizeTable.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-[#121923]/10 last:border-b-0">
                          {row.map((cell, idx) => (
                            <td
                              key={cell + idx}
                              className={`py-3 px-3.5 ${idx === 0 ? "font-semibold text-[#121923]" : "text-[#555D69]"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </RevealUp>

              <RevealUp delay={0.08} className="lg:col-span-4 bg-white border border-[#121923]/12 rounded-2xl p-6 md:p-7 shadow-[0_14px_36px_rgba(18,25,35,0.06)]">
                <span className="inline-block text-[11px] font-bold tracking-[0.14em] uppercase text-[#8E2B25] mb-1.5">
                  INSTANT FIT FINDER
                </span>
                <h3 className="font-display text-2xl font-semibold mb-1.5">
                  Find Your Exact Size
                </h3>
                <p className="text-xs text-[#555D69] mb-4">
                  Enter your chest and waist measurements in inches for an instant recommendation.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label htmlFor="fit-chest" className="block text-xs font-semibold mb-1">
                      Chest (in)
                    </label>
                    <input
                      id="fit-chest"
                      type="number"
                      min={34}
                      max={50}
                      value={chestInput}
                      onChange={(e) => setChestInput(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#121923]/15 bg-[#F8F6F1] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="fit-waist" className="block text-xs font-semibold mb-1">
                      Waist (in)
                    </label>
                    <input
                      id="fit-waist"
                      type="number"
                      min={26}
                      max={44}
                      value={waistInput}
                      onChange={(e) => setWaistInput(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-[#121923]/15 bg-[#F8F6F1] text-sm"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCalculateFit}
                  className="w-full py-3 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Calculate Recommended Size
                </button>

                <div className="mt-4 p-4 rounded-xl bg-[#EFEAE0] border border-[#121923]/10">
                  <span className="block text-[10px] font-bold tracking-[0.14em] text-[#8E2B25] uppercase mb-1">
                    RECOMMENDED GAOWALA FIT
                  </span>
                  <strong className="block text-base">{fitRecommendation}</strong>
                  <p className="text-xs text-[#555D69] mt-1">
                    Complimentary in-store sleeve &amp; hem tailoring included.
                  </p>
                </div>
              </RevealUp>
            </div>
          </div>
        </section>

        {/* 12 · FREQUENTLY ASKED QUESTIONS */}
        <section className="py-16 md:py-24 bg-[#EFEAE0]" id="faq">
          <div className="mx-auto w-[min(1280px,100%-2rem)]">
            <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-3">
                  CLIENT QUESTIONS ANSWERED
                </span>
                <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04]">
                  Frequently Asked{" "}
                  <em className="italic font-medium text-[#8E2B25]">Questions</em>
                </h2>
              </div>
              <p className="max-w-md text-sm md:text-base text-[#555D69]">
                Everything you need to know about sizing, showroom bundles, tailoring, and visiting our Brijmanganj flagship.
              </p>
            </RevealUp>

            <div className="space-y-3 max-w-4xl">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <RevealUp key={item.q} delay={idx * 0.04}>
                    <div className="bg-white border border-[#121923]/12 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm md:text-base cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#8E2B25] shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-sm text-[#555D69]">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </RevealUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13 · STORE MAP & DIRECT CONTACT SECTION */}
        <Suspense fallback={<div className="h-[460px] bg-[#F8F6F1]" />}>
          <MapContactSection />
        </Suspense>
      </main>

      {/* Bold Architectural Brand Strip + Footer (Reference Style in Burgundy & Midnight Navy) */}
      <div className="bg-[#8E2B25] text-[#F7F5F0] py-7 md:py-10 text-center sm:text-left">
        <div className="mx-auto w-[min(1280px,100%-2rem)] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <h3 className="font-display text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
            Tailored. Timeless. Unmistakably Yours.
          </h3>
          <span className="font-display text-base sm:text-xl tracking-[0.14em] uppercase text-[#F8F6F1]/90">
            GAOWALA MENS
          </span>
        </div>
      </div>

      <footer className="bg-[#121923] text-[#F7F5F0] pt-10 md:pt-14 pb-8">
        <div className="mx-auto w-[min(1280px,100%-2rem)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-8 md:gap-10 pb-8 md:pb-10 border-b border-[#F7F5F0]/15">
            <div className="col-span-2 md:col-span-1">
              <span className="block text-[11px] font-bold tracking-[0.16em] text-[#B38844] mb-2.5 md:mb-3">
                GAOWALA MENS
              </span>
              <p className="text-xs sm:text-sm text-[#B6BCC7] leading-relaxed max-w-md">
                Complete modern menswear — dress shirts, polos, denim, chinos, heritage jackets, tailored suits, leather footwear, and wristwatches.
              </p>
            </div>
            <div className="col-span-1">
              <span className="block text-[11px] font-bold tracking-[0.16em] text-[#B38844] mb-2.5 md:mb-3">
                VISIT THE STORE
              </span>
              <p className="text-xs sm:text-sm text-[#B6BCC7] leading-relaxed">
                Main Road, Brijmanganj
                <br />
                Maharajganj, UP 273157
                <br />
                Daily: 10:30 AM – 8:30 PM
              </p>
            </div>
            <div className="col-span-1">
              <span className="block text-[11px] font-bold tracking-[0.16em] text-[#B38844] mb-2.5 md:mb-3">
                DEPARTMENTS
              </span>
              <ul className="space-y-1.5 md:space-y-2 text-xs sm:text-sm text-[#B6BCC7]">
                <li><a href="#occasions" className="hover:text-[#B38844]">Five Collections</a></li>
                <li><a href="#bundles" className="hover:text-[#B38844]">Try the Look</a></li>
                <li><a href="#on-the-rail" className="hover:text-[#B38844]">On the Rail</a></li>
                <li><a href="#collections" className="hover:text-[#B38844]">Shop All 25 Items</a></li>
                <li><a href="#size-guide" className="hover:text-[#B38844]">Size &amp; Fit Guide</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1 pt-2 md:pt-0 border-t border-[#F7F5F0]/10 md:border-t-0">
              <span className="block text-[11px] font-bold tracking-[0.16em] text-[#B38844] mb-2.5 md:mb-3">
                CONNECT &amp; SOCIAL
              </span>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 md:block md:space-y-2 text-xs sm:text-sm text-[#B6BCC7]">
                <li><a href="#contact" className="hover:text-[#B38844] inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#B38844]" /> Store Map &amp; Contact</a></li>
                <li>
                  <a href="https://www.instagram.com/gaowalamens/" target="_blank" rel="noopener noreferrer" className="hover:text-[#B38844]">
                    Instagram @gaowalamens
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/ankitjaiswal.__official/" target="_blank" rel="noopener noreferrer" className="hover:text-[#B38844]">
                    Founder @ankitjaiswal.__official
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-[11px] sm:text-xs text-[#B6BCC7]">
            <span>© 2026 Gaowala Menswear &amp; Tailoring · Curated by Ankit Jaiswal</span>
            <span>Brijmanganj Flagship · All Rights Reserved</span>
          </div>
        </div>
      </footer>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewItem(null)}
            className="fixed inset-0 z-[80] bg-[#121923]/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#F8F6F1] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setQuickViewItem(null)}
                aria-label="Close Quick View"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#EFEAE0] hover:bg-[#121923] hover:text-[#F7F5F0] grid place-items-center z-10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square bg-[#EFEAE0]">
                <img
                  src={quickViewItem.image}
                  alt={quickViewItem.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 md:p-8 flex flex-col">
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#8E2B25] mb-1">
                  {quickViewItem.categoryLabel}
                </span>
                <h3 className="font-display text-3xl font-semibold leading-tight mb-2">
                  {quickViewItem.name}
                </h3>
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="text-xl font-bold">{formatINR(quickViewItem.price)}</span>
                  <span className="text-sm text-[#555D69] line-through">
                    {formatINR(quickViewItem.mrp)}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#8E2B25] text-[#F7F5F0] text-[10px] font-bold">
                    {quickViewItem.discount}
                  </span>
                </div>
                <p className="text-sm text-[#555D69] mb-4">{quickViewItem.description}</p>
                <div className="p-3 rounded-lg bg-[#EFEAE0] text-xs font-medium mb-5">
                  Fabric &amp; Craft: {quickViewItem.fabric}
                </div>

                <div className="mb-6">
                  <span className="block text-[10px] font-bold tracking-[0.14em] uppercase mb-2">
                    SELECT SIZE
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setModalSize(sz)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                          modalSize === sz
                            ? "bg-[#121923] border-[#121923] text-[#F7F5F0]"
                            : "border-[#121923]/15"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToBag(quickViewItem, modalSize);
                    setQuickViewItem(null);
                    setBagOpen(true);
                  }}
                  className="mt-auto w-full py-3.5 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Add to Bag — Lock Offer Price
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <div className="fixed inset-0 z-[80]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBagOpen(false)}
              className="absolute inset-0 bg-[#121923]/55"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Shopping Bag"
              className="absolute top-0 right-0 h-full w-full max-w-md bg-[#F8F6F1] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-[#121923]/10 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.14em] uppercase text-[#8E2B25]">
                    YOUR SELECTION
                  </span>
                  <h3 className="font-display text-2xl font-semibold">Shopping Bag</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close Shopping Bag"
                  className="w-9 h-9 rounded-full bg-[#EFEAE0] grid place-items-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {bag.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-sm text-[#555D69]">
                    <p>Your shopping bag is currently empty.</p>
                    <p className="mt-1">Add shirts, jeans, jackets, or showroom bundles.</p>
                  </div>
                ) : (
                  bag.map((item, idx) => (
                    <div
                      key={`${item.id}-${item.size}`}
                      className="flex gap-3.5 pb-4 border-b border-[#121923]/10"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1">
                        <h4 className="font-display text-lg font-semibold leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#555D69] mt-0.5 mb-2">
                          Size: {item.size} · {formatINR(item.price)}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#121923]/15 rounded-full">
                            <button
                              type="button"
                              onClick={() => updateQty(idx, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 grid place-items-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(idx, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 grid place-items-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromBag(idx)}
                            className="text-xs text-[#8E2B25] underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-6 border-t border-[#121923]/10 bg-[#EFEAE0]">
                <div className="flex items-center justify-between text-base font-bold mb-1">
                  <span>Order Subtotal</span>
                  <span>{formatINR(bagTotal)}</span>
                </div>
                <p className="text-xs text-[#555D69] mb-4">
                  Includes complimentary tailoring &amp; free in-store portfolio shoot.
                </p>
                <a
                  href="#contact"
                  onClick={() => {
                    if (bag.length > 0 && navigator.clipboard) {
                      const summary = bag
                        .map((i) => `${i.name} (${i.size}) x${i.qty}`)
                        .join(", ");
                      navigator.clipboard.writeText(summary).catch(() => {});
                      showToast("Selection copied! Visit or contact our Brijmanganj desk.");
                    }
                    setBagOpen(false);
                  }}
                  className="block w-full text-center py-3.5 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-sm font-semibold transition-colors"
                >
                  View Store Map &amp; Contact Desk
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] px-5 py-2.5 rounded-full bg-[#121923] text-[#F7F5F0] border border-[#B38844] text-xs font-semibold shadow-xl"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
