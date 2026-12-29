import { lazy, Suspense, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowDown, ExternalLink, Sparkles } from "lucide-react";

const HeroThreeCanvas = lazy(() => import("./HeroThreeCanvas"));

/**
 * Responsive Editorial Hero Section:
 * - Reload choreography: Down-to-Up entrance -> Middle shutter split open -> One-by-one reveal
 * - Small screens (< lg): HD Owner cutout anchors on top while text glides smoothly over it on scroll
 * - Large screens (lg+): Balanced two-column full-viewport showcase (copy left, owner cutout right)
 */
export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  // Natural scroll depth on Owner portrait so text glides seamlessly on mobile
  const ownerY = useTransform(smoothProgress, [0, 1], [0, 40]);
  const ownerScale = useTransform(smoothProgress, [0, 1], [1, 0.96]);
  const ownerOpacity = useTransform(smoothProgress, [0, 0.2, 0.95], [1, 1, 0.3]);

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      initial={prefersReduced ? false : { opacity: 0, y: 64 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full min-h-[100svh] lg:min-h-[100dvh] bg-[#0D131C] text-[#F7F5F0] overflow-x-clip flex flex-col justify-between pt-24 sm:pt-28 pb-5 lg:pb-7"
    >
      {/* Full-Bleed Atmospheric Showroom Backdrop */}
      <img
        src="/assets/real-store-chasens.jpg"
        alt="Gaowala Mens Flagship Interior"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D131C] via-[#0D131C]/82 to-[#0D131C]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D131C] via-transparent to-[#0D131C]/65" />

      {/* Subtle Ambient Three.js Gold Dust Particles (Deferred) */}
      <Suspense fallback={null}>
        <HeroThreeCanvas />
      </Suspense>

      {/* Middle-Outward Split Open Shutter Curtains */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed lg:absolute inset-0 z-30 flex overflow-hidden"
        >
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: "-105%" }}
            transition={{
              duration: 0.52,
              delay: 0.22,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="w-1/2 h-full bg-[#0D131C] border-r border-[#B38844]/60 flex items-center justify-end pr-4 shadow-[16px_0_48px_rgba(0,0,0,0.7)]"
          >
            <span className="font-display text-xs sm:text-sm tracking-[0.32em] uppercase text-[#B38844]">
              GAOWALA
            </span>
          </motion.div>

          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: "105%" }}
            transition={{
              duration: 0.52,
              delay: 0.22,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="w-1/2 h-full bg-[#0D131C] border-l border-[#B38844]/60 flex items-center justify-start pl-4 shadow-[-16px_0_48px_rgba(0,0,0,0.7)]"
          >
            <span className="font-display text-xs sm:text-sm tracking-[0.32em] uppercase text-[#F8F6F1]/75">
              MENSWEAR
            </span>
          </motion.div>
        </div>
      )}

      {/* Spacer for Top Floating Navbar Alignment */}
      <div className="h-1 lg:h-2 shrink-0" />

      {/* Main Center Stage: Mobile = Owner Top + Text Overlaps Below | Desktop = Text Left + Owner Right */}
      <div className="relative z-10 mx-auto w-[min(1320px,100%-2rem)] lg:w-[min(1320px,100%-4rem)] grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-12 items-center my-auto py-2 lg:py-0">
        {/* 01 · Owner HD Cutout (TOP on Small Screens with Sticky Scroll Layer, RIGHT on Desktop) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.52, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 lg:col-span-5 sticky top-20 lg:static z-0 lg:z-10 flex justify-center lg:justify-end"
        >
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { y: ownerY, scale: ownerScale, opacity: ownerOpacity }
            }
            className="group relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[440px] flex flex-col items-center"
          >
            {/* Soft Champagne Gold Radial Studio Glow Behind Cutout */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] rounded-full bg-[#B38844]/16 blur-[80px]"
            />

            {/* Floating Founder Tag */}
            <span className="relative z-10 self-end mb-1 lg:mb-2 px-3.5 py-1 rounded-full bg-[#121923]/75 backdrop-blur-md border border-[#B38844]/40 text-[9px] font-bold tracking-[0.16em] uppercase text-[#B38844]">
              Founder &amp; Head Stylist
            </span>

            {/* Background-Removed HD Owner Cutout */}
            <div className="relative z-10 h-[min(42vh,320px)] sm:h-[min(46vh,380px)] lg:h-[min(54vh,430px)] xl:h-[min(58vh,490px)] w-full flex items-end justify-center overflow-visible">
              <img
                src="/assets/owner-hero-cutout.webp?v=7"
                alt="Ankit Jaiswal — Founder & Owner, Gaowala Mens"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            {/* Nameplate Card (Desktop sits under cutout; Mobile displays compact inside lower overlap panel) */}
            <div className="hidden lg:flex relative z-20 -mt-10 w-full max-w-[360px] p-4 rounded-2xl bg-[#0D131C]/88 backdrop-blur-md border border-[#B38844]/35 items-center justify-between gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
              <div className="min-w-0">
                <span className="block text-[9px] font-bold tracking-[0.15em] uppercase text-[#B38844]">
                  Curated By Owner
                </span>
                <strong className="font-display text-2xl block leading-tight text-[#F8F6F1] truncate">
                  Ankit Jaiswal
                </strong>
                <span className="block text-[11px] text-[#B6BCC7] truncate mt-0.5">
                  @ankitjaiswal.__official · Free Alterations &amp; Shoot
                </span>
              </div>

              <a
                href="https://www.instagram.com/ankitjaiswal.__official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Ankit Jaiswal Instagram"
                className="w-10 h-10 rounded-full bg-[#B38844] hover:bg-[#F8F6F1] text-[#0D131C] flex items-center justify-center transition-colors shrink-0"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* 02 · Editorial Headline & Actions (Seamless Ink-Fade Overlap on Mobile Scroll, LEFT on Desktop) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.48, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-7 relative z-20 -mt-20 sm:-mt-24 lg:mt-0 bg-gradient-to-t from-[#0D131C] from-65% via-[#0D131C]/92 via-85% to-transparent lg:bg-none pt-16 pb-4 px-1 sm:px-2 lg:p-0"
        >
          {/* Compact Mobile Owner Identity Pill inside Overlapping Drawer */}
          <div className="flex lg:hidden items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
            <div className="min-w-0">
              <span className="block text-[9px] font-bold tracking-[0.15em] uppercase text-[#B38844]">
                Curated By Owner · @ankitjaiswal.__official
              </span>
              <strong className="font-display text-xl block leading-tight text-[#F8F6F1] truncate">
                Ankit Jaiswal
              </strong>
            </div>
            <a
              href="https://www.instagram.com/ankitjaiswal.__official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Ankit Jaiswal Instagram"
              className="w-8 h-8 rounded-full bg-[#B38844] text-[#0D131C] flex items-center justify-center shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="inline-flex items-center gap-2.5 mb-3 lg:mb-5">
            <span className="w-7 h-[1px] bg-[#B38844]" />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-[#B38844]">
              Season Edition · Brijmanganj Flagship
            </span>
          </div>

          <h1
            className="font-display font-semibold leading-[0.95] tracking-[-0.025em] text-[#F8F6F1] mb-3.5 lg:mb-5"
            style={{ fontSize: "clamp(2.35rem, 4.5vw, 5.15rem)" }}
          >
            Dressed for{" "}
            <em className="italic font-medium text-[#B38844]">Command.</em>
            <br />
            Tailored for Today.
          </h1>

          <p className="max-w-lg text-xs sm:text-base lg:text-[17px] text-[#B6BCC7] mb-5 lg:mb-8 leading-relaxed">
            Sharp double-breasted suiting, crisp French-cuff shirts, heritage outerwear, denim, and wristwatches handpicked for modern presence.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#collections"
              className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#B38844] hover:bg-[#F8F6F1] text-[#0D131C] text-[11px] sm:text-xs font-bold uppercase tracking-widest transition-colors"
            >
              <span>Explore 25 Pieces</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#bundles"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/20 text-[#F8F6F1] text-[11px] sm:text-xs font-bold uppercase tracking-widest transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B38844]" />
              <span>Try the Look</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Full-Screen Metadata Anchor */}
      <div className="relative z-20 mx-auto w-[min(1320px,100%-2rem)] lg:w-[min(1320px,100%-4rem)] pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[10px] font-bold tracking-[0.18em] uppercase text-[#B6BCC7]">
        <span className="hidden sm:inline">4.9★ CLIENT RATED · 3,100+ GENTLEMEN</span>
        <a
          href="#occasions"
          className="inline-flex items-center gap-2 text-[#B38844] hover:text-[#F8F6F1] transition-colors mx-auto sm:mx-0"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
        <span className="hidden md:inline">SUITS · SHIRTS · OUTERWEAR · DENIM</span>
      </div>
    </motion.section>
  );
}
