import { MapPin, Phone, Clock, Mail, ExternalLink, Navigation } from "lucide-react";
import { RevealUp } from "./MotionPrimitives";

export default function MapContactSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F8F6F1]" id="contact">
      <div className="mx-auto w-[min(1280px,100%-2rem)]">
        <RevealUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-[#8E2B25] mb-3">
              VISIT OUR FLAGSHIP &amp; DIRECT CONTACT
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-semibold leading-[1.04] text-[#121923]">
              Store Location &amp;
              <br />
              <em className="italic font-medium text-[#8E2B25]">Contact Info</em>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#555D69]">
            Walk into our Brijmanganj flagship showroom for personal styling, custom tailoring, or reach our store desk directly below.
          </p>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Map */}
          <RevealUp className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden border border-[#121923]/12 bg-white shadow-[0_14px_36px_rgba(18,25,35,0.07)]">
            <div className="relative flex-grow min-h-[360px] md:min-h-[440px] bg-[#EFEAE0]">
              <iframe
                title="Gaowala Mens Store Map — Brijmanganj, Maharajganj, UP"
                src="https://www.google.com/maps?q=Brijmanganj,+Maharajganj,+Uttar+Pradesh&output=embed"
                className="w-full h-full min-h-[360px] md:min-h-[440px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-5 bg-[#121923] text-[#F7F5F0] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-[10px] font-bold tracking-[0.16em] uppercase text-[#B38844]">
                  BRIJMANGANJ FLAGSHIP SHOWROOM
                </span>
                <p className="text-sm font-medium mt-0.5">
                  Gaowala Mens Fashion Store &amp; Tattoo, Brijmanganj, Maharajganj, UP
                </p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Brijmanganj+Maharajganj+Uttar+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#B38844] hover:bg-[#F7F5F0] text-[#121923] text-xs font-bold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </RevealUp>

          {/* Direct Contact Info Cards */}
          <RevealUp delay={0.1} className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-6 rounded-2xl bg-white border border-[#121923]/12 shadow-[0_14px_36px_rgba(18,25,35,0.06)] flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#EFEAE0] text-[#8E2B25] grid place-items-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#B38844] mb-1">
                  SHOWROOM ADDRESS
                </span>
                <h3 className="font-display text-xl font-semibold text-[#121923]">
                  Gaowala Mens Fashion Store &amp; Tattoo
                </h3>
                <p className="text-sm text-[#555D69] mt-1">
                  Main Market Road, Brijmanganj, Maharajganj, Uttar Pradesh 273157
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#121923]/12 shadow-[0_14px_36px_rgba(18,25,35,0.06)] flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#EFEAE0] text-[#8E2B25] grid place-items-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#B38844] mb-1">
                  STORE DESK &amp; WHATSAPP
                </span>
                <p className="font-semibold text-base text-[#121923]">+91 98380 00000</p>
                <p className="text-xs text-[#555D69] mt-1">
                  Direct stock inquiries, size checks &amp; bulk wedding orders
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#121923]/12 shadow-[0_14px_36px_rgba(18,25,35,0.06)] flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#EFEAE0] text-[#8E2B25] grid place-items-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#B38844] mb-1">
                  OPENING HOURS
                </span>
                <p className="font-semibold text-base text-[#121923]">Monday – Sunday</p>
                <p className="text-sm text-[#555D69] mt-0.5">10:30 AM – 8:30 PM (Open All 7 Days)</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#121923]/12 shadow-[0_14px_36px_rgba(18,25,35,0.06)] flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#EFEAE0] text-[#8E2B25] grid place-items-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="w-full">
                <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#B38844] mb-1">
                  EMAIL &amp; INSTAGRAM
                </span>
                <p className="font-semibold text-sm text-[#121923]">contact@gaowalamens.in</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <a
                    href="https://www.instagram.com/gaowalamens/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#121923] hover:bg-[#8E2B25] text-[#F7F5F0] text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>@gaowalamens</span>
                  </a>
                  <a
                    href="https://www.instagram.com/ankitjaiswal.__official/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#121923]/15 hover:border-[#121923] text-[#121923] text-xs font-semibold transition-colors"
                  >
                    <span>@ankitjaiswal.__official</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealUp>
        </div>
      </div>
    </section>
  );
}
