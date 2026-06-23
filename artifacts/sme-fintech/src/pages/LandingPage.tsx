import { motion } from "framer-motion";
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
  Star
} from "lucide-react";
import { SiWhatsapp, SiMastercard, SiVisa } from "react-icons/si";

import mindMapImg from "@assets/Screenshot_2026-06-22_182150_1782211275956.png";
import heroOwnerImg from "../assets/hero-owner.png";
import foodTruckImg from "../assets/food-truck.png";
import salonOwnerImg from "../assets/salon-owner.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-sunset flex items-center justify-center">
              <Store className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Vuka<span className="text-primary">Pay</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Stories</a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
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
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-semibold mb-6 border border-secondary/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                Built for South African Business
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight">
                One platform. <br/>
                Every tool your <span className="text-gradient">business needs</span> to grow.
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                From mobile POS and digital payments to smart inventory and automated reconciliation. The all-in-one financial partner for spaza shops, salons, and food trucks.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg h-14 px-8 rounded-full shadow-lg shadow-primary/25">
                  Start for Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg h-14 px-8 rounded-full border-2">
                  See Pricing
                </Button>
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-10 flex items-center gap-4 text-sm font-medium text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}&backgroundColor=f1f5f9`} alt="user" />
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
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                }}
              />
              
              {/* Floating Element */}
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-xl border border-border/50 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Payment Received</p>
                    <p className="text-xs text-muted-foreground">R 450.00 via SnapScan</p>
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
          <p className="text-center text-sm font-semibold text-muted-foreground mb-6 uppercase tracking-wider">Accept payments from everywhere</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale">
            <div className="flex items-center gap-2"><SiMastercard className="w-8 h-8" /><span className="text-xl font-bold font-display">Mastercard</span></div>
            <div className="flex items-center gap-2"><SiVisa className="w-8 h-8" /><span className="text-xl font-bold font-display">Visa</span></div>
            <div className="flex items-center gap-2"><SiWhatsapp className="w-8 h-8" /><span className="text-xl font-bold font-display">WhatsApp</span></div>
            <span className="text-xl font-bold font-display">SnapScan</span>
            <span className="text-xl font-bold font-display">MTN MoMo</span>
          </div>
        </div>
      </section>

      {/* Stats / Impact Section */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">10k+</div>
              <div className="text-primary-foreground/80 font-medium">Active Businesses</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">R50M+</div>
              <div className="text-primary-foreground/80 font-medium">Processed Monthly</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">100%</div>
              <div className="text-primary-foreground/80 font-medium">Offline Capable</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">24/7</div>
              <div className="text-primary-foreground/80 font-medium">WhatsApp Support</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Everything you need, nothing you don't.</h2>
            <p className="text-lg text-muted-foreground">We stripped away the corporate bloat to give you powerful, lightning-fast tools that actually make sense for your day-to-day hustle.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${feature.color}/10 text-${feature.color}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mindmap / Overview Section */}
      <section className="py-24 bg-foreground text-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[100px] rounded-full" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The entire ecosystem mapped out.</h2>
              <p className="text-lg text-white/70 mb-8">VukaPay isn't just a card machine. It's a complete operating system for your business, connecting your sales, inventory, and customers in real-time.</p>
              
              <ul className="space-y-4">
                {[
                  "Automated daily reconciliation",
                  "Smart inventory with low-stock alerts",
                  "Built-in micro-lending access based on sales",
                  "Works completely offline when networks drop"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button size="lg" className="mt-10 bg-white text-foreground hover:bg-white/90 rounded-full px-8">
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
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Built for the street, not the boardroom.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-[2.5rem] aspect-square md:aspect-[4/3]">
              <img 
                src={foodTruckImg} 
                alt="Food Truck" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1565123409695-4b56bb615174?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">Food Vendors</div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">Fast queues, happy customers.</h3>
                <p className="text-white/80 max-w-sm">Tap to pay, instant WhatsApp receipts, and offline mode when the festival connection drops.</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-[2.5rem] aspect-square md:aspect-[4/3]">
              <img 
                src={salonOwnerImg} 
                alt="Salon Owner" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <div className="bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">Salons & Services</div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">Bookings meets billing.</h3>
                <p className="text-white/80 max-w-sm">Track staff performance, manage multi-profile businesses, and forecast next month's cashflow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-muted/50 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Real stories from the hustle.</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Before VukaPay, I was writing everything in a book. Now I know exactly what's selling and my customers love the WhatsApp receipts.",
                author: "Thabo M.",
                role: "Spaza Shop Owner, Soweto",
                rating: 5
              },
              {
                quote: "The offline mode is a lifesaver during load shedding. I don't lose a single sale anymore. Best decision I made for my truck.",
                author: "Sarah N.",
                role: "Food Truck Operator, Cape Town",
                rating: 5
              },
              {
                quote: "I used the cashflow projector to get a micro-loan for new salon equipment. The approval was instant because all my sales were already recorded.",
                author: "Lerato D.",
                role: "Salon Owner, Mamelodi",
                rating: 5
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-border shadow-sm"
              >
                <div className="flex gap-1 text-secondary mb-6">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-lg text-foreground mb-8 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary font-display">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground font-display">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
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
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Stop managing. Start growing.</h2>
              <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">Join thousands of South African entrepreneurs who have taken control of their business with VukaPay.</p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg h-14 px-8 rounded-full">
                  Create Free Account
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10 text-lg h-14 px-8 rounded-full">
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
            <span className="font-display font-bold text-xl tracking-tight">Vuka<span className="text-primary">Pay</span></span>
          </div>
          <p className="text-muted-foreground mb-8">Empowering South African businesses with world-class tools.</p>
          <div className="flex justify-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: Smartphone,
    title: "Mobile POS",
    desc: "Turn your phone into a powerful card machine. Accept cash, card, and QR payments instantly.",
    color: "primary"
  },
  {
    icon: WifiOff,
    title: "Always Offline Mode",
    desc: "Load shedding? No network? No problem. Keep selling offline and sync when you're back.",
    color: "accent"
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Integrated",
    desc: "Send receipts, invoices, and restock orders directly through WhatsApp where your customers live.",
    color: "green-500"
  },
  {
    icon: BarChart3,
    title: "Smart Inventory",
    desc: "Track every item. Get automatic low-stock alerts and analyze which products actually drive profit.",
    color: "secondary"
  },
  {
    icon: TrendingUp,
    title: "Cashflow Projector",
    desc: "See into the future with 6-month AI forecasts. Know when to save and when you can afford to expand.",
    color: "primary"
  },
  {
    icon: ShieldCheck,
    title: "Micro-Lending Access",
    desc: "Need stock? Apply for instant business funding directly in the app, approved based on your real sales data.",
    color: "accent"
  }
];
