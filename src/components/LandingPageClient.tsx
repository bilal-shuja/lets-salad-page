"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Apple,
  CheckCircle2,
  ChevronRight,
  Download,
  Home,
  Instagram,
  LayoutGrid,
  ListOrdered,
  Menu,
  Package,
  Play,
  Share2,
  Star,
  Twitter,
  Video,
  X,
} from "lucide-react";
import Image from "next/image";
import { ParticleBackground } from "@/components/ParticleBackground";

const APP_STORE_URL =
  "https://apps.apple.com/app/letsalad/idXXXXXXXXX" as const;
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.letsalad.app" as const;
const ADMIN_PANEL_URL = "https://calo.dwrylight.com/admin" as const;

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const NAV_ITEMS = [
  { href: "#top", label: "Home", icon: Home },
  { href: "#features", label: "Features", icon: LayoutGrid },
  { href: "#how-it-works", label: "How It Works", icon: ListOrdered },
  { href: "#plans", label: "Plans", icon: Package },
  { href: "#download", label: "Download", icon: Download },
];

export function LandingPageClient() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0d1f14] via-[#0a1810] to-[#071208] text-[#E2E8F0]">
      <ParticleBackground />
      <FloatingNav />
      <MobileTopBar />
      <main className="relative z-10 pl-0 md:pl-24">
        <HeroSection />
        <ArabicStrip />
        <FeaturesSection />
        <HowItWorksSection />
        <ScreensSection />
        <PlansSection />
        <TestimonialsSection />
        <DownloadCTASection />
      </main>
      <SiteFooter />
    </div>
  );
}

function FloatingNav() {
  const [activeHash, setActiveHash] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const updateHash = () => {
      const h = typeof window !== "undefined" ? window.location.hash.slice(1) || "top" : "top";
      setActiveHash(h);
    };
    updateHash();
    window.addEventListener("hashchange", updateHash);
    const sections = ["top", "features", "how-it-works", "plans", "download"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.getAttribute("id") || "";
          if (sections.includes(id)) setActiveHash(id === "" ? "top" : id);
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("hashchange", updateHash);
      observer.disconnect();
    };
  }, []);

  const activeLabel = NAV_ITEMS.find((i) => i.href === `#${activeHash}`)?.label ?? "Home";
  const showTooltip = hovered ?? (activeHash ? activeLabel : null);

  return (
    <nav
      className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 md:block"
      aria-label="Main navigation"
    >
      <div className="flex items-center gap-3">
        <div
          className="flex flex-col items-center gap-2.5 rounded-[2rem] border border-white/10 bg-white/5 px-4 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
          style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)" }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === (item.href === "#top" ? "top" : item.href.slice(1));
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="relative flex items-center justify-center"
                onMouseEnter={() => setHovered(item.label)}
                onMouseLeave={() => setHovered(null)}
              >
                {isActive && (
                  <span className="absolute -left-3.5 top-1/2 h-7 w-0.5 -translate-y-1/2 rounded-full bg-[#00B14F]" />
                )}
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-br from-[#00B14F] to-[#00d95a] text-white shadow-lg shadow-[#00B14F]/30"
                      : "text-[#94A3B8] hover:bg-white/10 hover:text-[#E2E8F0]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </a>
            );
          })}
          <div className="mt-1.5 h-px w-10 bg-gradient-to-r from-[#00B14F] via-[#FF6B35] to-[#00B14F] opacity-70" />
        </div>
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 backdrop-blur-md"
            >
              <span className="text-sm font-medium text-white">{showTooltip}</span>
              <ChevronRight className="h-4 w-4 text-white/70" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

function MobileTopBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-black/20 px-4 py-3 backdrop-blur-xl md:hidden">
        <a href="#top" className="flex items-center gap-1 text-lg font-semibold">
          <span className="text-white">Let</span>
          <span className="text-[#00B14F]">Salad</span>
        </a>
        <div className="flex items-center gap-2">
          <a
            href="#download"
            className="rounded-full bg-[#00B14F] px-3 py-1.5 text-xs font-semibold text-white"
          >
            Download
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-white/80 hover:bg-white/10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-x-0 top-14 z-30 border-b border-white/10 bg-black/40 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg py-3 text-sm font-medium text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative px-4 py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-center">
        <motion.div
          className="flex-1 space-y-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#00B14F]/30 bg-[#00B14F]/10 px-3 py-1.5 text-xs font-medium text-[#00B14F] backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00B14F]" />
            Riyadh-first healthy meal subscription
          </motion.div>

          <h1 className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            Healthy Meals Delivered To Your Door, Every Day
          </h1>

          <p className="max-w-xl text-balance text-sm text-[#94A3B8] sm:text-base">
            Subscribe to a meal plan, pick your meals, and we&apos;ll handle the
            rest. Fresh, nutritious, and customized to your goals.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <a
              href={APP_STORE_URL}
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-left text-white backdrop-blur-sm hover:bg-white/15"
            >
              <Apple className="h-7 w-7" />
              <span className="text-xs">
                Download on the
                <span className="block text-sm font-semibold">
                  App Store
                </span>
              </span>
            </a>
            <a
              href={PLAY_STORE_URL}
              className="inline-flex items-center gap-3 rounded-xl bg-[#00B14F] px-5 py-3 text-left text-white shadow-lg shadow-[#00B14F]/25 hover:bg-[#009344]"
            >
              <Play className="h-7 w-7" />
              <span className="text-xs">
                Get it on
                <span className="block text-sm font-semibold">
                  Google Play
                </span>
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4 text-xs text-[#94A3B8]">
            <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
              <CheckCircle2 className="h-4 w-4 text-[#34C759]" />
              <span>Dietitian-approved meals</span>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full border border-[#FF6B35]/30 bg-[#FF6B35]/10 px-3 py-1.5 text-[#FF9500] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF9500]" />
              <span>Limited spots in Riyadh</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative flex-1"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -left-6 top-8 h-24 w-24 rounded-full bg-[#FF6B35]/20 blur-2xl" />
            <div className="absolute -right-10 bottom-4 h-32 w-32 rounded-full bg-[#00B14F]/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl">
              {/* background food images, sit \"behind\" the glass */}
              <div className="pointer-events-none absolute inset-y-2 right-0 flex w-32 flex-col items-center justify-between opacity-90">
                <div className="h-20 w-20 overflow-hidden rounded-2xl shadow-lg ring-2 ring-white/70">
                  <Image
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=160&q=80"
                    alt="Fresh salad"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="h-16 w-16 overflow-hidden rounded-xl shadow-lg ring-2 ring-white/60">
                  <Image
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=128&q=80"
                    alt="Healthy bowl"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mb-2 h-14 w-14 overflow-hidden rounded-xl shadow-lg ring-2 ring-white/60">
                  <Image
                    src="https://images.unsplash.com/photo-1547592166-23ac45744acd?w=112&q=80"
                    alt="Healthy meal"
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <div>
                    <p className="text-xs font-medium text-[#94A3B8]">
                      Today&apos;s delivery
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Lunch arriving in 12 mins
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-[#00B14F]/30 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#34C759]">
                    On the way
                  </span>
                </div>
                <div className="space-y-3 px-4 py-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                    <p className="text-xs font-medium text-[#94A3B8]">
                      Today&apos;s meals
                    </p>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">
                        Grilled Chicken Power Bowl
                      </span>
                      <span className="text-[#94A3B8]">520 kcal</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <MacroPill label="Calories" value="1,650" unit="kcal" />
                    <MacroPill label="Protein" value="120" unit="g" />
                    <MacroPill label="Carbs" value="150" unit="g" />
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-[#00B14F]" />
                  </div>
                  <p className="text-[10px] text-[#94A3B8]">
                    You&apos;re on track to hit your daily goal. Keep it going! 💪
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MacroPill(props: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm">
      <p className="text-[10px] text-[#94A3B8]">{props.label}</p>
      <p className="text-xs font-semibold text-white">
        {props.value}
        <span className="ml-0.5 text-[10px] font-normal text-[#94A3B8]">
          {props.unit}
        </span>
      </p>
    </div>
  );
}

function ArabicStrip() {
  return (
    <section
      id="arabic"
      className="border-y border-white/10 px-4 py-6"
      dir="rtl"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl sm:flex-row"
      >
        <p className="font-medium text-white">
          وجبات صحية يتم تسليمها إلى باب منزلك كل يوم
        </p>
        <p className="text-xs text-[#94A3B8]">
          خطط وجبات مرنة، تتبع التوصيل مباشرة، ودعم كامل باللغة العربية
        </p>
      </motion.div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      title: "Flexible Subscriptions",
      icon: "📦",
      description:
        "Choose from weekly or monthly plans with 1, 2, or 3 meals per day.",
    },
    {
      title: "Customize Your Meals",
      icon: "🥗",
      description:
        "Pick your meals daily from our rotating chef-crafted menu with full customization options.",
    },
    {
      title: "Real-Time Delivery Tracking",
      icon: "🚚",
      description:
        "Know exactly when your meal is being prepared, on its way, and delivered.",
    },
    {
      title: "Nutrition Dashboard",
      icon: "📊",
      description:
        "Track your daily calories, protein, carbs, and fat intake automatically.",
    },
    {
      title: "Meal Calendar",
      icon: "📅",
      description:
        "View and plan your entire week of meals at a glance in one place.",
    },
    {
      title: "Bilingual Support",
      icon: "🌍",
      description:
        "Full Arabic and English support throughout the app experience.",
    },
  ];

  return (
    <motion.section
      id="features"
      className="py-12 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      variants={sectionVariants}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Why LetSalad?
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
            Everything you need to eat healthier without thinking about
            planning, cooking, or counting macros.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-xl"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-lg backdrop-blur-sm">
                <span>{feature.icon}</span>
              </div>
              <h3 className="text-sm font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-xs text-[#94A3B8]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      title: "Choose Your Plan",
      description:
        "Pick a subscription that fits your lifestyle — from light eaters to fitness enthusiasts.",
    },
    {
      title: "Select Your Meals",
      description:
        "Browse our daily menu and customize each meal to your taste. We have options for every dietary preference.",
    },
    {
      title: "We Deliver Fresh",
      description:
        "Your meals are prepared fresh each morning and delivered right to your door at your preferred time.",
    },
  ];

  return (
    <motion.section
      id="how-it-works"
      className="py-12 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      variants={sectionVariants}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            How It Works
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
            A simple 3-step flow designed to fit into your daily routine.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
            >
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00B14F]/20 text-xs font-semibold text-[#00B14F]">
                  {index + 1}
                </div>
                <h3 className="text-sm font-semibold text-white">
                  {step.title}
                </h3>
              </div>
              <p className="text-xs text-[#94A3B8]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative mx-auto w-[280px] overflow-hidden rounded-[2.5rem] border-[10px] border-[#1A1A1A] bg-[#1A1A1A] shadow-xl ${className}`}
    >
      <div className="absolute left-1/2 top-0 z-10 h-5 w-20 -translate-x-1/2 rounded-b-2xl bg-[#1A1A1A]" />
      <div className="min-h-[420px] overflow-hidden rounded-[1.5rem] bg-white">
        {children}
      </div>
    </div>
  );
}

function ScreensSection() {
  const screens = [
    {
      title: "Dashboard",
      description: "See today's delivery status and your nutrition at a glance.",
      accent: "#00B14F",
      content: (
        <div className="flex h-full flex-col bg-[#F8F8F8] p-3">
          <p className="text-[10px] font-medium text-[#6B6B6B]">Today&apos;s delivery</p>
          <p className="text-xs font-semibold text-[#1A1A1A]">Lunch · On the way</p>
          <div className="mt-3 rounded-xl bg-white p-2 shadow-sm">
            <p className="text-[10px] text-[#6B6B6B]">Grilled Chicken Bowl</p>
            <p className="text-xs font-semibold text-[#00B14F]">~12 min</p>
          </div>
        </div>
      ),
    },
    {
      title: "Meal Selection",
      description: "Customize each meal to your taste and dietary preferences.",
      accent: "#FF6B35",
      content: (
        <div className="flex h-full flex-col bg-white p-3">
          <p className="text-[10px] text-[#6B6B6B]">Tomorrow&apos;s meals</p>
          <div className="mt-2 space-y-2">
            <div className="rounded-lg border border-[#E5E5E5] p-2">
              <p className="text-[10px] font-semibold">Breakfast</p>
              <p className="text-[10px] text-[#6B6B6B]">Oats & berries</p>
            </div>
            <div className="rounded-lg border-2 border-[#FF6B35] bg-[#FFF5F0] p-2">
              <p className="text-[10px] font-semibold">Lunch · Swap</p>
              <p className="text-[10px] text-[#6B6B6B]">Customize</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Delivery Tracking",
      description: "Track your courier in real time until it arrives.",
      accent: "#34C759",
      content: (
        <div className="flex h-full flex-col justify-center bg-[#F0FDF4] p-3">
          <div className="mx-auto h-12 w-12 rounded-full bg-[#34C759]/20 flex items-center justify-center">
            <span className="text-lg">🚚</span>
          </div>
          <p className="mt-2 text-center text-xs font-semibold text-[#1A1A1A]">On the way</p>
          <p className="text-center text-[10px] text-[#6B6B6B]">Est. 10 min</p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E5E5]">
            <div className="h-full w-3/4 rounded-full bg-[#34C759]" />
          </div>
        </div>
      ),
    },
    {
      title: "Nutrition Dashboard",
      description: "Daily calories, protein, carbs, and fat at a glance.",
      accent: "#00B14F",
      content: (
        <div className="flex h-full flex-col bg-white p-3">
          <p className="text-[10px] text-[#6B6B6B]">Today&apos;s intake</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {["1,650 kcal", "120g protein", "150g carbs", "55g fat"].map((v, i) => (
              <div key={i} className="rounded-lg bg-[#F8F8F8] p-2 text-center">
                <p className="text-[10px] font-semibold text-[#1A1A1A]">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 h-16 rounded-xl bg-gradient-to-t from-[#00B14F]/20 to-[#00B14F]/5" />
        </div>
      ),
    },
    {
      title: "Meal Calendar",
      description: "View and plan your entire week of meals at a glance.",
      accent: "#FF6B35",
      content: (
        <div className="flex h-full flex-col bg-white p-3">
          <p className="text-[10px] font-medium text-[#6B6B6B]">This week</p>
          <div className="mt-2 flex gap-1">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <div
                key={`weekday-${i}`}
                className={`flex-1 rounded-lg p-1 text-center text-[9px] ${
                  i === 2 ? "bg-[#FF6B35] text-white" : "bg-[#F8F8F8] text-[#6B6B6B]"
                }`}
              >
                {d}
              </div>
            ))}
          </div>
          <div className="mt-2 space-y-1">
            <div className="rounded border border-[#E5E5E5] px-2 py-1 text-[10px]">Lunch ✓</div>
            <div className="rounded border border-[#E5E5E5] px-2 py-1 text-[10px]">Dinner</div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <motion.section
      id="screens"
      className="py-12 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      variants={sectionVariants}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              A Preview Of The App
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              From choosing your meals to tracking delivery and monitoring your
              macros, LetSalad brings everything into one clean, bilingual
              experience.
            </p>
          </div>
          <p className="text-xs text-[#94A3B8]">
            Screens shown are conceptual mockups. Actual app design may vary.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-8 lg:gap-10">
          {screens.map((screen, i) => (
            <motion.div
              key={screen.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center"
            >
              <PhoneFrame>
                {screen.content}
              </PhoneFrame>
              <p className="mt-3 text-xs font-semibold text-white">{screen.title}</p>
              <p className="mt-0.5 max-w-[240px] text-center text-[11px] text-[#94A3B8]">
                {screen.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function PlansSection() {
  const plans = [
    {
      name: "Starter",
      price: "SAR 25/day",
      meals: "1 meal / day",
      description: "Perfect if you want to dip your toes into healthy eating.",
      highlighted: false,
    },
    {
      name: "Balanced",
      price: "SAR 45/day",
      meals: "2 meals / day",
      description: "Our most popular plan for busy professionals in Riyadh.",
      highlighted: true,
      badge: "Most popular",
    },
    {
      name: "Full Day",
      price: "SAR 65/day",
      meals: "3 meals / day",
      description:
        "Breakfast, lunch, and dinner taken care of — all week long.",
      highlighted: false,
    },
  ];

  return (
    <motion.section
      id="plans"
      className="py-12 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      variants={sectionVariants}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Subscription Plans
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
            Simple, transparent pricing. Actual prices are managed inside the
            app and may vary by city and promotion.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:items-stretch">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex min-h-full flex-col rounded-2xl border bg-white/5 p-5 backdrop-blur-xl ${
                plan.highlighted
                  ? "border-[#00B14F] shadow-[0_0_40px_rgba(0,177,79,0.15)]"
                  : "border-white/10"
              }`}
            >
              <div className="flex-1">
                {plan.badge ? (
                  <div className="mb-3 inline-flex items-center gap-1 rounded-full border border-[#FF6B35]/30 bg-[#FF6B35]/10 px-3 py-1 text-[11px] font-medium text-[#FF6B35]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
                    {plan.badge}
                  </div>
                ) : null}
                <h3 className="text-sm font-semibold text-white">
                  {plan.name}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">{plan.meals}</p>
                <p className="mt-4 text-lg font-semibold text-white">
                  {plan.price}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">Billed via the app</p>
                <p className="mt-4 text-xs text-[#94A3B8]">
                  {plan.description}
                </p>
              </div>
              <div className="mt-6 flex-shrink-0">
                <a
                  href={APP_STORE_URL}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#00B14F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#009344]"
                >
                  Subscribe in App
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sara, Riyadh",
      quote:
        "LetSalad made it so easy to stay on track during my work week. I don&apos;t think about food — it just arrives.",
    },
    {
      name: "Mohammed, Coach",
      quote:
        "My clients finally have a meal partner I can trust. The macros are clear and the portions are consistent.",
    },
    {
      name: "Lama, Busy Mom",
      quote:
        "The app is super simple, in Arabic and English. I love being able to change meals the night before.",
    },
  ];

  return (
    <motion.section
      className="py-12 sm:py-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      variants={sectionVariants}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Loved By Early Subscribers
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              Join a growing community of people in Riyadh who are upgrading
              their daily meals.
            </p>
          </div>
          <div className="text-right text-xs text-[#94A3B8]">
            <p className="font-semibold text-white">
              1,000+ subscribers in Riyadh
            </p>
            <p>and expanding across Saudi Arabia</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
            >
              <div className="mb-2 flex items-center gap-1 text-[#FFB800]">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-[#FFB800]" />
                ))}
              </div>
              <p className="text-xs text-white">{t.quote}</p>
              <p className="mt-4 text-xs font-semibold text-[#94A3B8]">
                {t.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function DownloadCTASection() {
  return (
    <section id="download" className="px-4 py-12 sm:py-16">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl bg-[#00B14F] py-10 sm:py-12">
        <div className="absolute inset-0 bg-gradient-to-r from-[#009344] via-[#00B14F] to-[#00d95a] opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_120%,rgba(255,255,255,0.12),transparent)]" />
        <div className="relative flex flex-col items-center justify-center gap-8 px-6 sm:flex-row sm:gap-10 sm:px-8">
          <div className="min-w-0 flex-shrink-0 text-center sm:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Start Your Healthy Journey Today
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/95 sm:text-base">
              Download the LetSalad app to subscribe, pick your meals, and track
              every delivery in real time.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href={APP_STORE_URL}
              className="inline-flex items-center gap-2.5 rounded-xl bg-black/90 px-5 py-3 text-left text-white shadow-lg shadow-black/25 transition hover:bg-black"
            >
              <Apple className="h-7 w-7" />
              <span className="text-xs">
                Download on the
                <span className="block text-sm font-semibold">App Store</span>
              </span>
            </a>
            <a
              href={PLAY_STORE_URL}
              className="inline-flex items-center gap-2.5 rounded-xl bg-white px-5 py-3 text-left text-[#1A1A1A] shadow-lg shadow-black/15 transition hover:bg-gray-100"
            >
              <Play className="h-7 w-7" />
              <span className="text-xs">
                Get it on
                <span className="block text-sm font-semibold">Google Play</span>
              </span>
            </a>
            <div className="flex flex-col items-center rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg border-2 border-dashed border-white/50 bg-white/5 text-[10px] text-white/70">
                QR code
              </div>
              <p className="mt-1.5 text-[10px] font-medium text-white/90">Scan to download</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/20 pt-10 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 pb-8">
        <div className="grid gap-8 text-sm text-[#94A3B8] md:grid-cols-4">
          <div>
            <div className="flex items-center gap-1 text-lg font-semibold tracking-tight">
              <span className="text-white">Let</span>
              <span className="text-[#00B14F]">Salad</span>
            </div>
            <p className="mt-3 text-xs">
              Healthy meal subscriptions designed for busy lives in Saudi
              Arabia. Fresh, chef-prepared, and delivered daily.
            </p>
            <div className="mt-4 flex gap-3 text-[#94A3B8]">
              <a href="#" aria-label="Instagram" className="hover:text-white">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Twitter / X" className="hover:text-white">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" aria-label="TikTok" className="hover:text-white">
                <Video className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Snapchat" className="hover:text-white">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-1 text-xs">
              <li><a href="#top" className="hover:text-white">Home</a></li>
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#plans" className="hover:text-white">Plans</a></li>
              <li><a href="#download" className="hover:text-white">Download</a></li>
              <li>
                <a href={ADMIN_PANEL_URL} rel="noopener noreferrer" className="hover:text-white">
                  Admin Panel
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Legal
            </h3>
            <ul className="mt-3 space-y-1 text-xs">
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Contact
            </h3>
            <ul className="mt-3 space-y-1 text-xs">
              <li>Email: support@letsalad.com</li>
              <li>Phone: +966-XXX-XXXX</li>
              <li>Location: Riyadh, Saudi Arabia</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <p className="mx-auto max-w-7xl px-4 text-xs text-[#94A3B8]">
          © 2025 LetSalad. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

