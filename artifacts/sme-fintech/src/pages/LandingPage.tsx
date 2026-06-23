import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Smartphone,
  BarChart3,
  WifiOff,
  MessageCircle,
  Store,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Users,
  CreditCard,
  PieChart,
  Layers,
  ChevronRight,
  X,
  Zap,
  Bell,
  Gift,
  Receipt,
  RefreshCw,
  Package,
  AlertTriangle,
  LineChart,
  UserCheck,
  Activity,
  QrCode,
  Wallet,
  Repeat,
  ScanLine,
  BarChart2,
  DollarSign,
  FileText,
  Building2,
} from "lucide-react";
import { SiWhatsapp, SiMastercard, SiVisa } from "react-icons/si";

import mindMapImg from "@assets/Screenshot_2026-06-22_182150_1782211275956.png";
import heroOwnerImg from "../assets/hero-owner.png";
import foodTruckImg from "../assets/food-truck.png";
import salonOwnerImg from "../assets/salon-owner.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

type SubFeature = {
  icon: React.ElementType;
  title: string;
  desc: string;
};

type Feature = {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
  accent: string;
  subFeatures: SubFeature[];
};

const features: Feature[] = [
  {
    icon: Smartphone,
    title: "Mobile POS",
    desc: "Turn your phone into a full point-of-sale terminal — accept payments anywhere, anytime.",
    color: "primary",
    accent: "from-orange-500/20 to-amber-500/20",
    subFeatures: [
      {
        icon: ScanLine,
        title: "Sales Processing",
        desc: "Ring up sales instantly with a clean, fast interface. Add items, apply discounts, and close the sale in seconds.",
      },
      {
        icon: CreditCard,
        title: "Cash & Card Payments",
        desc: "Accept cash, debit cards, and credit cards seamlessly — all reconciled in one report at the end of the day.",
      },
      {
        icon: QrCode,
        title: "QR Code Scanning",
        desc: "Scan product barcodes or customer QR codes to speed up checkout lines and reduce human error.",
      },
      {
        icon: RefreshCw,
        title: "End-of-Day Reconciliation",
        desc: "Automatically balance your daily till — cash in vs. sales out — so you always know exactly where you stand.",
      },
    ],
  },
  {
    icon: Package,
    title: "Smart Inventory",
    desc: "Know exactly what stock you have, what's running low, and what needs reordering — all in real time.",
    color: "secondary",
    accent: "from-yellow-500/20 to-amber-400/20",
    subFeatures: [
      {
        icon: BarChart2,
        title: "Stock Tracking",
        desc: "Monitor every item across all locations in real time. Never lose track of what's on your shelves again.",
      },
      {
        icon: Bell,
        title: "Low Stock Alerts",
        desc: "Get notified before you run out. Set custom thresholds per product and receive alerts via app or WhatsApp.",
      },
      {
        icon: Repeat,
        title: "Auto Restock",
        desc: "Automatically generate purchase orders when stock dips below your set level. No more emergency supply runs.",
      },
      {
        icon: Activity,
        title: "Usage Tracking",
        desc: "Understand which items sell fast, which sit on shelves, and where your capital is tied up unnecessarily.",
      },
      {
        icon: Layers,
        title: "Bulk & Item Sales",
        desc: "Sell by the unit or by the crate. Switch between bulk pricing and individual item pricing with a single tap.",
      },
    ],
  },
  {
    icon: CreditCard,
    title: "Digital Payments",
    desc: "Accept payments from every channel your customers prefer — no customer left behind.",
    color: "primary",
    accent: "from-blue-500/20 to-cyan-400/20",
    subFeatures: [
      {
        icon: Wallet,
        title: "Mobile Wallets",
        desc: "Accept payments from all major mobile wallets instantly. Funds arrive in your account the same day.",
      },
      {
        icon: QrCode,
        title: "SnapScan & MoMo",
        desc: "Fully integrated with South Africa's most popular payment apps — SnapScan and MTN Mobile Money.",
      },
      {
        icon: ScanLine,
        title: "QR Payments",
        desc: "Display your unique QR code and let customers scan to pay. Fast, contactless, and completely cashless.",
      },
      {
        icon: CreditCard,
        title: "eWallet & Cards",
        desc: "Accept eWallet transfers, Visa, and Mastercard — giving your customers every payment option they need.",
      },
    ],
  },
  {
    icon: MessageCircle,
    title: "Customer Engagement",
    desc: "Build relationships that bring customers back again and again — directly through WhatsApp.",
    color: "accent",
    accent: "from-green-500/20 to-emerald-400/20",
    subFeatures: [
      {
        icon: Gift,
        title: "Loyalty Programs",
        desc: "Reward your regulars with points, discounts, or free items. Retain customers without expensive marketing.",
      },
      {
        icon: SiWhatsapp,
        title: "WhatsApp Orders",
        desc: "Let customers browse and order through WhatsApp — the app they already use every day.",
      },
      {
        icon: Receipt,
        title: "Digital Receipts",
        desc: "Send professional receipts directly to customers via WhatsApp or SMS immediately after every sale.",
      },
    ],
  },
  {
    icon: TrendingUp,
    title: "Cashflow Projector",
    desc: "See into the future of your business with AI-powered 6-month financial forecasts.",
    color: "primary",
    accent: "from-purple-500/20 to-violet-400/20",
    subFeatures: [
      {
        icon: LineChart,
        title: "6-Month Forecasts",
        desc: "See projected income and expenses 6 months ahead based on your real historical sales data.",
      },
      {
        icon: BarChart3,
        title: "Income & Expense Trends",
        desc: "Visualize whether your revenue is growing faster or slower than your costs — and plan accordingly.",
      },
    ],
  },
  {
    icon: PieChart,
    title: "Expense & Income Analysis",
    desc: "Understand where every rand is going and get alerts before problems become crises.",
    color: "secondary",
    accent: "from-red-500/20 to-orange-400/20",
    subFeatures: [
      {
        icon: AlertTriangle,
        title: "Growth vs. Escalating Costs",
        desc: "Instantly see if your costs are rising faster than your revenue — before it eats into your profit margin.",
      },
      {
        icon: Bell,
        title: "Insight Alerts",
        desc: "Get proactive notifications when spending patterns change abnormally, so you can act before it's too late.",
      },
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    desc: "Deep, actionable insights into every part of your business — in plain language, not accountant speak.",
    color: "primary",
    accent: "from-indigo-500/20 to-blue-400/20",
    subFeatures: [
      {
        icon: TrendingUp,
        title: "Sales Insights",
        desc: "Know your best-selling products, peak trading hours, and highest-value customers — all at a glance.",
      },
      {
        icon: DollarSign,
        title: "Expense Tracking",
        desc: "See exactly where every rand goes. Categorise spending and spot where costs can be cut.",
      },
      {
        icon: Users,
        title: "Staff Management",
        desc: "Monitor each team member's sales performance, track shifts, and calculate commissions automatically.",
      },
      {
        icon: Activity,
        title: "Performance Analytics",
        desc: "A full health dashboard for your business — revenue trends, profit margins, and growth metrics.",
      },
    ],
  },
  {
    icon: WifiOff,
    title: "Offline Functionality",
    desc: "Load shedding? No signal? No problem. VukaPay keeps working when the network doesn't.",
    color: "accent",
    accent: "from-slate-500/20 to-zinc-400/20",
    subFeatures: [
      {
        icon: Zap,
        title: "Works Without Data",
        desc: "Every core feature — sales, inventory, receipts — works 100% offline. Nothing stops when the network does.",
      },
      {
        icon: RefreshCw,
        title: "Auto-Sync When Connected",
        desc: "All offline transactions sync instantly the moment connectivity is restored. Zero data loss, guaranteed.",
      },
      {
        icon: ShieldCheck,
        title: "Built for Township Realities",
        desc: "Designed specifically for areas with unreliable connectivity — so no sale is ever lost due to poor signal.",
      },
    ],
  },
  {
    icon: Building2,
    title: "Multi-Profile Management",
    desc: "Run multiple businesses or locations from a single app — switch between profiles in seconds.",
    color: "secondary",
    accent: "from-teal-500/20 to-cyan-400/20",
    subFeatures: [
      {
        icon: Layers,
        title: "Multiple Business Profiles",
        desc: "Manage your spaza shop, food stall, and salon all from one account — with separate books for each.",
      },
      {
        icon: UserCheck,
        title: "Easy Profile Switching",
        desc: "Jump between business profiles instantly with a single tap — no logging out, no confusion.",
      },
      {
        icon: FileText,
        title: "Consolidated Reporting",
        desc: "View combined or individual reports across all your businesses to see your full financial picture.",
      },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Micro-Lending Access",
    desc: "Apply for small business funding directly in the app — approved based on your real sales data.",
    color: "primary",
    accent: "from-emerald-500/20 to-green-400/20",
    subFeatures: [
      {
        icon: DollarSign,
        title: "In-App Funding Applications",
        desc: "Apply for business capital without visiting a bank. Fill out a short form and get a decision fast.",
      },
      {
        icon: BarChart3,
        title: "Sales-Based Approval",
        desc: "Your real sales history in VukaPay is your credit record — strong sales = better loan offers.",
      },
      {
        icon: ShieldCheck,
        title: "Transparent Repayments",
        desc: "Repayments are automatically calculated as a small percentage of daily sales — no fixed monthly pressure.",
      },
    ],
  },
];

export default function LandingPage() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const handleFeatureClick = (index: number) => {
    setSelectedFeature(selectedFeature === index ? null : index);
  };

  const active = selectedFeature !== null ? features[selectedFeature] : null;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-sunset flex items-center justify-center">
              <Store className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Vuka<span className="text-primary">Pay</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
            <a href="#features" className="hover:text-primary transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">
              How it Works
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div
                variants={fadeIn}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-semibold mb-6 border border-secondary/30"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                Built for South African Business
              </motion.div>

              <motion.h1
                variants={fadeIn}
                className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight"
              >
                One platform. <br />
                Every tool your{" "}
                <span className="text-gradient">business needs</span> to grow.
              </motion.h1>

              <motion.p
                variants={fadeIn}
                className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl"
              >
                From mobile POS and digital payments to smart inventory and
                automated reconciliation. The all-in-one financial partner for
                spaza shops, salons, and food trucks.
              </motion.p>

              <motion.div
                variants={fadeIn}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg h-14 px-8 rounded-full shadow-lg shadow-primary/25"
                >
                  Start for Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg h-14 px-8 rounded-full border-2"
                >
                  See Pricing
                </Button>
              </motion.div>

              <motion.div
                variants={fadeIn}
                className="mt-10 flex items-center gap-4 text-sm font-medium text-muted-foreground"
              >
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}&backgroundColor=f1f5f9`}
                        alt="user"
                      />
                    </div>
                  ))}
                </div>
                <p>Trusted by 10,000+ township businesses</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[3rem] transform rotate-3 scale-105 -z-10" />
              <img
                src={heroOwnerImg}
                alt="Proud business owner"
                className="rounded-[2.5rem] object-cover w-full h-full shadow-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              <div
                className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-xl border border-border/50 animate-bounce"
                style={{ animationDuration: "3s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      Payment Received
                    </p>
                    <p className="text-xs text-muted-foreground">
                      R 450.00 via SnapScan
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="py-10 border-y border-border/50 bg-muted/30">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-semibold text-muted-foreground mb-6 uppercase tracking-wider">
            Accept payments from everywhere
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale">
            <div className="flex items-center gap-2">
              <SiMastercard className="w-8 h-8" />
              <span className="text-xl font-bold font-display">Mastercard</span>
            </div>
            <div className="flex items-center gap-2">
              <SiVisa className="w-8 h-8" />
              <span className="text-xl font-bold font-display">Visa</span>
            </div>
            <div className="flex items-center gap-2">
              <SiWhatsapp className="w-8 h-8" />
              <span className="text-xl font-bold font-display">WhatsApp</span>
            </div>
            <span className="text-xl font-bold font-display">SnapScan</span>
            <span className="text-xl font-bold font-display">MTN MoMo</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Everything you need, nothing you don't.
            </h2>
            <p className="text-lg text-muted-foreground">
              Click any feature to see exactly what's inside — built for the
              real needs of South African entrepreneurs.
            </p>
          </div>

          <p className="text-center text-sm text-muted-foreground/60 mb-12 flex items-center justify-center gap-2">
            <ChevronRight className="w-4 h-4" />
            Select a feature to explore its capabilities
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {features.map((feature, i) => {
              const isSelected = selectedFeature === i;
              return (
                <motion.button
                  key={i}
                  data-testid={`feature-card-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleFeatureClick(i)}
                  className={`text-left p-6 rounded-3xl border transition-all duration-300 group cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground shadow-xl shadow-primary/20 scale-[1.02]"
                      : "border-border/50 bg-card hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:scale-[1.01]"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                      isSelected
                        ? "bg-white/20"
                        : "bg-primary/10"
                    }`}
                  >
                    <feature.icon
                      className={`w-6 h-6 ${isSelected ? "text-white" : "text-primary"}`}
                    />
                  </div>
                  <h3
                    className={`text-base font-bold font-display mb-2 ${
                      isSelected ? "text-white" : "text-foreground"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed line-clamp-2 ${
                      isSelected ? "text-white/80" : "text-muted-foreground"
                    }`}
                  >
                    {feature.desc}
                  </p>
                  <div
                    className={`mt-4 flex items-center gap-1 text-xs font-semibold ${
                      isSelected ? "text-white/90" : "text-primary"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <X className="w-3 h-3" /> Close
                      </>
                    ) : (
                      <>
                        <ChevronRight className="w-3 h-3" /> Explore
                      </>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={selectedFeature}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="mt-6 rounded-3xl border border-primary/20 bg-card overflow-hidden shadow-xl shadow-primary/5"
              >
                {/* Panel Header */}
                <div className={`bg-gradient-to-r ${active.accent} border-b border-primary/10 p-8 md:p-10`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 flex-shrink-0">
                        <active.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-1">
                          {active.title}
                        </h3>
                        <p className="text-muted-foreground max-w-2xl">{active.desc}</p>
                      </div>
                    </div>
                    <button
                      data-testid="feature-detail-close"
                      onClick={() => setSelectedFeature(null)}
                      className="flex-shrink-0 w-9 h-9 rounded-full bg-foreground/8 hover:bg-foreground/15 flex items-center justify-center transition-colors"
                    >
                      <X className="w-4 h-4 text-foreground/60" />
                    </button>
                  </div>
                </div>

                {/* Sub-features */}
                <div className="p-8 md:p-10">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {active.subFeatures.map((sub, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: j * 0.07 }}
                        className="flex gap-4 p-5 rounded-2xl bg-muted/40 border border-border/40 hover:border-primary/30 hover:bg-primary/3 transition-all group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                          <sub.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground font-display text-sm mb-1">
                            {sub.title}
                          </h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {sub.desc}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Mindmap / Overview Section */}
      <section className="py-24 bg-foreground text-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[100px] rounded-full" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                The entire ecosystem mapped out.
              </h2>
              <p className="text-lg text-white/70 mb-8">
                VukaPay isn't just a card machine. It's a complete operating
                system for your business, connecting your sales, inventory, and
                customers in real-time.
              </p>

              <ul className="space-y-4">
                {[
                  "Automated daily reconciliation",
                  "Smart inventory with low-stock alerts",
                  "Built-in micro-lending access based on sales",
                  "Works completely offline when networks drop",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                className="mt-10 bg-white text-foreground hover:bg-white/90 rounded-full px-8"
              >
                Explore Platform Capabilities
              </Button>
            </div>

            <div className="bg-white/5 p-4 rounded-3xl backdrop-blur-sm border border-white/10">
              <img
                src={mindMapImg}
                alt="Platform Mind Map"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Built for the street, not the boardroom.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-[2.5rem] aspect-square md:aspect-[4/3]">
              <img
                src={foodTruckImg}
                alt="Food Truck"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1565123409695-4b56bb615174?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
                  Food Vendors
                </div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">
                  Fast queues, happy customers.
                </h3>
                <p className="text-white/80 max-w-sm">
                  Tap to pay, instant WhatsApp receipts, and offline mode when
                  the festival connection drops.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-[2.5rem] aspect-square md:aspect-[4/3]">
              <img
                src={salonOwnerImg}
                alt="Salon Owner"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <div className="bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
                  Salons & Services
                </div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">
                  Bookings meets billing.
                </h3>
                <p className="text-white/80 max-w-sm">
                  Track staff performance, manage multi-profile businesses, and
                  forecast next month's cashflow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-sunset opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-foreground text-background rounded-[3rem] p-10 md:p-20 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-50" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary rounded-full blur-[100px] opacity-50" />

            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                Stop managing. Start growing.
              </h2>
              <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
                Join thousands of South African entrepreneurs who have taken
                control of their business with VukaPay.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white text-lg h-14 px-8 rounded-full"
                >
                  Create Free Account
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white/20 text-white hover:bg-white/10 text-lg h-14 px-8 rounded-full"
                >
                  Talk to Sales
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-sunset flex items-center justify-center">
              <Store className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Vuka<span className="text-primary">Pay</span>
            </span>
          </div>
          <p className="text-muted-foreground mb-8">
            Empowering South African businesses with world-class tools.
          </p>
          <div className="flex justify-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
            <a href="#" className="hover:text-foreground">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
