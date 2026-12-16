"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ExternalLink, Check } from "lucide-react";
import MarqueeStrip from "./MarqueeStrip";

type FreelanceCard = {
  id: string;
  title: string;
  badge: "CONCEPT DEMO" | "CLIENT WORK" | "LIVE PRODUCT";
  image: string;
  alt: string;
  description: string;
  bullets: string[];
  tags: string[];
  ctaLabel: string;
  href: string;
  external: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
};

const freelanceCards: FreelanceCard[] = [
  {
    id: "urban-eats",
    title: "Urban Eats",
    badge: "CONCEPT DEMO",
    image: "/freelance/urban-eats.webp",
    alt: "Urban Eats restaurant website concept with menu and table reservations",
    description:
      "Restaurant website concept with a full menu and table reservations, built to show restaurants how online booking can replace phone-only reservations.",
    bullets: [
      "Menu pages with prices",
      "Table reservation form",
      "Mobile-first, fast-loading design",
      "Built for cafes and restaurants",
    ],
    tags: ["Restaurant Website", "Reservations", "UI/UX"],
    ctaLabel: "View Live Demo",
    href: "https://urbaneats704.netlify.app/",
    external: true,
  },
  {
    id: "bytebrew",
    title: "ByteBrew",
    badge: "CONCEPT DEMO",
    image: "/freelance/bytebrew.webp",
    alt: "ByteBrew cafe ordering website concept",
    description:
      "Coffee and cafe ordering website concept where customers can browse the menu and place orders online instead of waiting in line.",
    bullets: [
      "Cafe menu and ordering flow",
      "Clean, modern cafe branding",
      "Mobile-friendly ordering experience",
      "Built for coffee shops and cafes",
    ],
    tags: ["Cafe Website", "Online Ordering", "Web Design"],
    ctaLabel: "View Live Demo",
    href: "https://bytebrewweb.netlify.app/",
    external: true,
  },
  {
    id: "ibm-group",
    title: "IBM GROUP",
    badge: "CLIENT WORK",
    image: "/freelance/ibm-group.webp",
    alt: "Meta Ads, Instagram Reels, and social media content design for IBM GROUP",
    description:
      "Digital marketing for IBM GROUP, Jalandhar - Meta Ads, Instagram Reels, and poster design to generate enquiries for their overseas jobs and travel services.",
    bullets: [
      "Facebook and Instagram (Meta) Ads management",
      "12 Instagram Reels per month",
      "Poster and carousel design",
      "Lead generation campaigns",
    ],
    tags: ["Meta Ads", "Social Media", "Lead Generation", "Content"],
    ctaLabel: "Work With Me",
    href: "#contact",
    external: false,
  },
  {
    id: "leadpage-tools",
    title: "LeadPage Tools",
    badge: "LIVE PRODUCT",
    image: "/freelance/leadpage-tools.webp",
    alt: "LeadPage Tools homepage for local business QR and enquiry tools",
    description:
      "My own product for local businesses. Free QR and enquiry tools that turn Instagram and WhatsApp enquiries into one organised inbox, so no customer enquiry gets lost.",
    bullets: [
      "6 free tools: WhatsApp QR, Google review QR, menu QR, Instagram bio link, offer and booking page, enquiry page",
      "Every enquiry lands in one inbox with follow-up tracking",
      "Printable QR posters for counters, tables, and shop windows",
      "Built, deployed, and maintained by me end to end",
    ],
    tags: ["QR Tools", "Lead Generation", "SaaS Product"],
    ctaLabel: "Try LeadPage Tools",
    href: "https://leadpage-tools.vercel.app",
    external: true,
    secondaryLabel: "Work With Me",
    secondaryHref: "#contact",
  },
];

const servicesStrip = [
  "Website Making & Fixing",
  "Meta Ads & Social Media",
  "AI Automation",
  "WhatsApp & Booking Systems",
];

const badgeStyles: Record<FreelanceCard["badge"], string> = {
  "CONCEPT DEMO": "text-cyan-400 border-cyan-500/25 bg-cyan-500/10",
  "CLIENT WORK": "text-emerald-400 border-emerald-500/25 bg-emerald-500/10",
  "LIVE PRODUCT": "text-blue-400 border-blue-500/25 bg-blue-500/10",
};

export default function FreelanceWork() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="w-full relative border-t border-white/5 bg-[#0f0f11] overflow-hidden">
      <MarqueeStrip
        words={[
          "FREELANCE SERVICES",
          "FAST WEBSITES",
          "META ADS",
          "AI AUTOMATION",
          "WHATSAPP SYSTEMS",
          "LEAD GENERATION",
        ]}
      />

      <div className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Section Header */}
          <div className="mb-12 md:mb-16">
            <p className="text-blue-400 text-xs font-bold tracking-[0.25em] uppercase mb-3">
              FREELANCE SERVICES
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 text-white max-w-4xl leading-[1.1]">
              Websites, Marketing &amp; AI Automation for Businesses
            </h2>
            <p className="text-base md:text-lg text-gray-400 font-light max-w-3xl leading-relaxed mb-8">
              I help cafes, restaurants, and local businesses get more customers with fast websites,
              Meta Ads, social media content, and my own product LeadPage Tools for QR and enquiry management.
            </p>

            {/* Services Strip */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-4 border-t border-white/10">
              {servicesStrip.map((service) => (
                <span
                  key={service}
                  className="px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.04] text-gray-200 text-xs sm:text-sm font-medium backdrop-blur-md"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* 2x2 Work Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {freelanceCards.map((card, idx) => (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
                className="flex flex-col rounded-[2rem] bg-[#0B0F14] border border-white/[0.08] shadow-[0_4px_40px_rgba(0,0,0,0.4)] overflow-hidden group hover:border-white/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_80px_rgba(59,130,246,0.1)]"
              >
                {/* Top Image (16:10) */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#080b10] border-b border-white/[0.06]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 100vw, (max-width: 1280px) 48vw, 600px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className={`text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border ${badgeStyles[card.badge]}`}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5">
                    {card.title}
                  </h3>

                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-5">
                    {card.description}
                  </p>

                  {/* Deliverable Bullets */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-gray-300 text-sm">
                        <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-gray-300 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Action Button(s) */}
                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-3">
                    {card.external ? (
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors w-full sm:w-auto"
                      >
                        <span>{card.ctaLabel}</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={card.href}
                        onClick={scrollToContact}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] border border-white/15 text-white font-semibold text-sm hover:bg-white/15 transition-colors w-full sm:w-auto"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                    {card.secondaryLabel && card.secondaryHref && (
                      <a
                        href={card.secondaryHref}
                        onClick={scrollToContact}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] border border-white/15 text-white font-semibold text-sm hover:bg-white/15 transition-colors w-full sm:w-auto"
                      >
                        <span>{card.secondaryLabel}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Call To Action */}
          <div className="mt-12 md:mt-16 p-8 sm:p-10 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
                Have a cafe, restaurant, or local business? I can build your website, run your ads,
                and automate your customer replies.
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Working remotely with businesses across India and worldwide.
              </p>
            </div>
            <a
              href="mailto:shreyans.jaiwal704@gmail.com"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors shrink-0 w-full sm:w-auto"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
