import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { 
  ShieldCheck, 
  HandCoins, 
  BarChart3, 
  MessageCircle, 
  ChevronRight,
  TrendingUp,
  Landmark,
  Users2
} from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg">B</div>
            <span className="font-headline font-bold text-lg text-primary tracking-tight">BLMC MemberConnect</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
            <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">About BLMC</Link>
            <Link href="/auth/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
            <Button asChild className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">
              <Link href="/auth/register">Join Cooperative</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-[#F3F6FA] to-white">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 text-center lg:text-left animate-in fade-in slide-in-from-left-8 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider self-center lg:self-start">
                <ShieldCheck className="size-3" />
                Trusted by 500+ Members
              </div>
              <h1 className="font-headline text-4xl md:text-6xl font-black text-foreground leading-[1.1] tracking-tight">
                Empowering <span className="text-primary italic">Bansud</span> Through Unity
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto lg:mx-0 font-medium">
                The digital gateway for Bansud Livestock Multipurpose Cooperative. Manage savings, borrow products, and stay updated with real-time financial transparency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="rounded-full px-8 text-lg h-14 shadow-xl hover:translate-y-[-2px] transition-transform">
                  <Link href="/auth/register">Register Now <ChevronRight className="ml-2 size-5" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 bg-white/50 backdrop-blur-sm border-2">
                  <Link href="/auth/login">Access Account</Link>
                </Button>
              </div>
            </div>
            <div className="relative animate-in fade-in zoom-in duration-1000 delay-200">
              <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image 
                  src="https://picsum.photos/seed/blmc-hero/800/800" 
                  alt="Cooperative Hero" 
                  fill 
                  className="object-cover"
                  data-ai-hint="livestock farm"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex gap-4 items-center animate-bounce-slow">
                <div className="bg-accent/20 p-3 rounded-xl">
                  <TrendingUp className="size-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Annual Growth</p>
                  <p className="text-xl font-black text-foreground">+24%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <h2 className="font-headline text-3xl md:text-4xl font-black mb-4">Service Excellence</h2>
              <p className="text-muted-foreground font-medium">Everything you need to manage your cooperative participation in one secure platform.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Digital Ledger",
                  desc: "Track every peso with our automated, real-time transaction history and savings monitoring.",
                  icon: BarChart3,
                  color: "bg-blue-500"
                },
                {
                  title: "Instant Credit",
                  desc: "Request cooperative products on credit with instant recording and transparent payment terms.",
                  icon: HandCoins,
                  color: "bg-cyan-500"
                },
                {
                  title: "AI Assistant",
                  desc: "24/7 intelligent support to guide you through services and answer common inquiries.",
                  icon: MessageCircle,
                  color: "bg-indigo-500"
                },
                {
                  title: "Direct Access",
                  desc: "Receive urgent announcements and event notifications directly on your mobile device.",
                  icon: Landmark,
                  color: "bg-teal-500"
                }
              ].map((feature, i) => (
                <div key={i} className="group p-8 rounded-3xl border border-border hover:border-primary/50 transition-all hover:shadow-2xl hover:translate-y-[-8px]">
                  <div className={cn("size-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg", feature.color)}>
                    <feature.icon className="size-7" />
                  </div>
                  <h3 className="font-headline text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm font-medium">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
          <div className="container mx-auto px-4 text-center text-white relative z-10">
            <h2 className="font-headline text-4xl md:text-5xl font-black mb-8 leading-tight">Ready to join the <br/><span className="text-accent">BLMC Community?</span></h2>
            <div className="flex flex-wrap justify-center gap-6">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 rounded-full px-12 h-14 font-bold text-lg">
                <Link href="/auth/register">Start My Registration</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6 text-white">
                <div className="size-8 rounded-lg bg-primary flex items-center justify-center font-bold text-lg">B</div>
                <span className="font-headline font-bold text-xl tracking-tight">BLMC MemberConnect</span>
              </div>
              <p className="max-w-sm mb-6 leading-relaxed">
                Dedicated to improving the livelihoods of Bansud's residents through professional livestock management and cooperative strength.
              </p>
              <div className="flex gap-4">
                {/* Social icons would go here */}
              </div>
            </div>
            <div>
              <h4 className="font-headline text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm">
                <li><Link href="#features" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link href="#about" className="hover:text-white transition-colors">Our Mission</Link></li>
                <li><Link href="/auth/login" className="hover:text-white transition-colors">Login</Link></li>
                <li><Link href="/auth/register" className="hover:text-white transition-colors">Registration</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline text-white font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Landmark className="size-4 shrink-0 mt-1" />
                  <span>Poblacion, Bansud, <br/>Oriental Mindoro</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="size-4 shrink-0" />
                  <span>support@blmc.com.ph</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest">
            <p>© 2024 BLMC Service Management System v1.0</p>
            <div className="flex gap-6">
              <span>Developers: Kate, Janwin, Kenn, Kezaiah, Leonard</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}