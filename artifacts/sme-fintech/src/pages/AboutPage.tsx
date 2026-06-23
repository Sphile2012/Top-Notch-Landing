import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  MapPin,
  Heart,
  Zap,
  Shield,
  Users,
  Globe,
  Target,
  Lightbulb,
  Phone,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Community First",
    desc: "Every decision we make starts with the question: does this make life easier for township entrepreneurs?",
  },
  {
    icon: Zap,
    title: "Built for Low-Connectivity",
    desc: "We engineered VukaPay to work offline first. Patchy data shouldn't stop a business from running.",
  },
  {
    icon: Shield,
    title: "Transparent & Trustworthy",
    desc: "No hidden fees. No surprise charges. Clear pricing in rands so you always know where you stand.",
  },
  {
    icon: Globe,
    title: "Proudly South African",
    desc: "Built in Johannesburg by people who grew up buying from spaza shops. This is personal.",
  },
  {
    icon: Target,
    title: "Results Over Features",
    desc: "We ship what moves the needle — not what sounds good on a pitch deck. Merchants are our compass.",
  },
  {
    icon: Lightbulb,
    title: "Relentlessly Innovative",
    desc: "The informal economy is resourceful and fast-moving. We match that energy every single day.",
  },
];

const team = [
  {
    name: "Thabo Mokoena",
    role: "CEO & Co-founder",
    bio: "Former FNB product lead. Grew up in Soweto, spent 10 years watching his mother's spaza shop struggle with cash-only operations.",
    avatar: "TM",
    color: "from-orange-400 to-amber-500",
  },
  {
    name: "Priya Naidoo",
    role: "CTO & Co-founder",
    bio: "Ex-Yoco engineering lead. Obsessed with offline-first architecture and payment infrastructure for emerging markets.",
    avatar: "PN",
    color: "from-teal-400 to-cyan-500",
  },
  {
    name: "Zanele Dlamini",
    role: "Head of Product",
    bio: "Human-centred design practitioner with 8 years in fintech. Runs UX research sessions in townships every quarter.",
    avatar: "ZD",
    color: "from-purple-400 to-pink-500",
  },
  {
    name: "Sipho Khumalo",
    role: "Head of Partnerships",
    bio: "Built MTN MoMo's SA merchant network. Knows every payment rail in the country.",
    avatar: "SK",
    color: "from-blue-400 to-indigo-500",
  },
];

const milestones = [
  { year: "2021", label: "Founded", desc: "Started in a garage in Soweto after watching Thabo's mother lose R12,000 to a fraudulent POS terminal." },
  { year: "2022", label: "First 100", desc: "Our first 100 spaza shop merchants. Ran every onboarding session in person." },
  { year: "2023", label: "Series A", desc: "Raised R45M to expand into hair salons and food vendors. Launched WhatsApp receipts." },
  { year: "2024", label: "10,000+", desc: "Crossed 10,000 active businesses. Processed over R600M in total payment volume." },
  { year: "2025", label: "Lending", desc: "Launched VukaCredit — working capital loans based on real sales data, not credit scores." },
  { year: "Today", label: "Growing", desc: "Expanding to Namibia and Zimbabwe while doubling down on AI-powered insights for merchants." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-white font-black text-sm font-display">V</span>
              </div>
              <span className="text-xl font-black font-display">
                Vuka<span className="text-primary">Pay</span>
              </span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="/#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="/#how-it-works" className="hover:text-primary transition-colors">How it Works</Link>
            <Link href="/about" className="text-primary font-semibold">About</Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="hidden md:flex">Sign In</Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-5">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                Johannesburg, South Africa
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-black mb-6 leading-[1.05]">
              We believe every{" "}
              <span className="text-primary">township business</span>{" "}
              deserves world-class tools.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              VukaPay was born from a simple observation — the businesses that power South Africa's informal economy have been ignored by fintech for too long. We're here to change that.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Origin story */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-white">
                It started with a R12,000 loss.
              </h2>
              <p className="text-white/70 leading-relaxed mb-4">
                In 2021, our CEO Thabo's mother ran a spaza shop in Soweto. She trusted a POS terminal from a company that disappeared overnight — taking R12,000 of her savings with it.
              </p>
              <p className="text-white/70 leading-relaxed mb-4">
                That day, Thabo called Priya. Together they asked a question: why does a spaza shop owner have fewer protections, worse tools, and more friction than a pick-n-pay franchise?
              </p>
              <p className="text-white/70 leading-relaxed">
                Six months later, VukaPay was born — a platform designed from the ground up for the realities of township business: low connectivity, cash-heavy, WhatsApp-native, and community-rooted.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "10,000+", label: "Active businesses" },
                { value: "R600M+", label: "Processed to date" },
                { value: "4 years", label: "In the trenches" },
                { value: "2 countries", label: "And expanding" },
              ].map((s, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="text-3xl font-display font-black text-primary mb-1">{s.value}</div>
                  <div className="text-sm text-white/60">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold text-primary uppercase tracking-widest mb-3 block">Timeline</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold">How we got here.</h2>
          </motion.div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-[3.25rem] top-0 bottom-0 w-px bg-border hidden sm:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-24 text-right hidden sm:block">
                    <span className="text-sm font-bold text-primary font-display">{m.year}</span>
                  </div>
                  <div className="flex-shrink-0 w-3 h-3 rounded-full bg-primary mt-1.5 ring-4 ring-primary/20 hidden sm:block" />
                  <div className="flex-1 bg-card border border-border/50 rounded-2xl p-5 hover:border-primary/30 hover:shadow-md transition-all">
                    <div className="sm:hidden text-xs font-bold text-primary mb-1">{m.year}</div>
                    <div className="font-bold font-display mb-1">{m.label}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold text-primary uppercase tracking-widest mb-3 block">Our Values</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold">What we stand for.</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-card border border-border/50 rounded-3xl p-7 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold font-display text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-bold text-primary uppercase tracking-widest mb-3 block">The Team</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold">People you can trust.</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              We have skin in the game. Many of us grew up in the communities we now serve.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card border border-border/50 rounded-3xl p-6 text-center hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <span className="text-white font-black text-lg font-display">{member.avatar}</span>
                </div>
                <h3 className="font-bold font-display mb-0.5">{member.name}</h3>
                <div className="text-xs text-primary font-semibold mb-3">{member.role}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-foreground text-background rounded-[2rem] md:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-40" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary rounded-full blur-[100px] opacity-40" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-primary mx-auto mb-6 flex items-center justify-center shadow-lg shadow-primary/30">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4">
                Ready to vuka?
              </h2>
              <p className="text-base sm:text-lg text-white/70 mb-8 max-w-lg mx-auto">
                Join 10,000+ South African entrepreneurs already using VukaPay to run smarter businesses.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg h-14 px-8 rounded-full">
                  Create Free Account <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Link href="/">
                  <Button size="lg" variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10 text-lg h-14 px-8 rounded-full w-full sm:w-auto">
                    View Features
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-10">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-black text-xs font-display">V</span>
            </div>
            <span className="font-black font-display">Vuka<span className="text-primary">Pay</span></span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built with purpose in Johannesburg. 2025 VukaPay.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
