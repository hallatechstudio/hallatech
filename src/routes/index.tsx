import { createFileRoute } from "@tanstack/react-router";
import heroImage from "@/assets/hero.jpg";
import teamImage from "@/assets/team.jpg";
import imgSoundhalla from "@/assets/work-soundhalla.jpg";
import imgCashwyre from "@/assets/work-cashwyre.jpg";
import imgAldora from "@/assets/work-aldora.jpg";
import imgVibeazy from "@/assets/work-vibeazy.jpg";
import imgTunenova from "@/assets/work-tunenova.jpg";
import imgTracla from "@/assets/work-tracla.jpg";
import { ArrowRight, ArrowUpRight, Sparkles, Code2, TrendingUp, Megaphone, Palette, BarChart3, ShieldCheck, Mail, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "HallaTech — We build & grow tech products that matter" },
      { name: "description", content: "A venture studio partnering with founders to design, build, and scale tech products. Product development, growth marketing, and design done right." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Stats />
      <Works />
      <Services />
      <About />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
      <nav className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-primary text-primary-foreground grid place-items-center font-serif text-lg">H</span>
          <span className="font-serif text-xl tracking-tight">HallaTech</span>
        </a>
        <ul className="hidden md:flex items-center gap-9 text-sm text-muted-foreground">
          <li><a href="#works" className="hover:text-foreground transition-colors">Work</a></li>
          <li><a href="#services" className="hover:text-foreground transition-colors">Services</a></li>
          <li><a href="#process" className="hover:text-foreground transition-colors">Process</a></li>
          <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
        </ul>
        <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-smooth">
          Start a project
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-28 lg:pt-28 lg:pb-40 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 animate-float-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground mb-8">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Venture studio · Building since 2021
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] text-balance">
            We build & grow <em className="italic text-primary/80">tech products</em> that matter.
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl text-balance">
            Most tech never reaches its potential. We fix that — combining world-class product development with user adoption and growth strategy.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#works" className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 text-base font-medium shadow-elegant hover:shadow-soft transition-smooth">
              Explore our work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-4 text-base font-medium hover:bg-secondary transition-smooth">
              Book a call
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-border/60">
            <img src={heroImage} alt="HallaTech crafting digital products" width={1536} height={1280} className="w-full h-auto" />
          </div>
          <div className="absolute -top-6 -left-6 rounded-2xl bg-card border border-border shadow-soft px-5 py-4">
            <div className="font-serif text-3xl">20+</div>
            <div className="text-xs text-muted-foreground">Products shipped</div>
          </div>
          <div className="absolute -bottom-6 -right-6 rounded-2xl bg-primary text-primary-foreground shadow-soft px-5 py-4">
            <div className="font-serif text-3xl">1M+</div>
            <div className="text-xs opacity-80">Users reached</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Soundhalla", "Cashwyre", "Aldora", "Vibeazy", "TuneNova", "Tracla", "Sharp Pocket", "ShopNSure", "Teilorr"];
  const row = [...items, ...items];
  return (
    <section className="border-y border-border bg-card/40 py-8 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {row.map((n, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            <span className="font-serif text-2xl text-muted-foreground/70">{n}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { n: "20+", l: "Products built", s: "Innovative solutions delivered" },
    { n: "12+", l: "Industries served", s: "Diverse market expertise" },
    { n: "1M+", l: "Users reached", s: "Global impact achieved" },
    { n: "8+", l: "Countries", s: "Worldwide presence" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
      <div className="max-w-2xl mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Our impact</p>
        <h2 className="font-serif text-4xl md:text-5xl text-balance">Products developed, businesses scaled, impact made.</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.l} className="rounded-2xl border border-border bg-card p-8 transition-smooth hover:shadow-soft hover:-translate-y-1">
            <div className="font-serif text-5xl text-primary mb-3">{s.n}</div>
            <div className="font-medium">{s.l}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.s}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const works = [
  { name: "Soundhalla", tag: "Music & Entertainment", desc: "An intelligent platform fueling artist growth with data-driven marketing and accessible funding solutions.", img: imgSoundhalla },
  { name: "Cashwyre", tag: "Fintech", desc: "Simplifying global payments using Bitcoin and crypto rails — faster, easier, more affordable cross-border transfers.", img: imgCashwyre },
  { name: "Aldora", tag: "Gaming", desc: "Bridging the gap between raw metrics and actionable intelligence in gaming's $250B ecosystem.", img: imgAldora },
  { name: "Vibeazy", tag: "Lifestyle", desc: "Find places to chill on your budget — restaurants, lounges, and hangouts that match your vibe.", img: imgVibeazy },
  { name: "TuneNova", tag: "Music & Entertainment", desc: "Grow your fanbase across Spotify, Apple Music, and YouTube with smart promotion tools.", img: imgTunenova },
  { name: "Tracla", tag: "Customer Loyalty", desc: "Track customer spending, reward top customers, and make more sales with smart loyalty automation.", img: imgTracla },
];

function Works() {
  return (
    <section id="works" className="bg-card/30 border-y border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Selected work</p>
            <h2 className="font-serif text-4xl md:text-5xl text-balance">Products we've built and supported.</h2>
          </div>
          <p className="text-muted-foreground max-w-md">From startups to scale-ups, we've shipped products that matter and create real impact.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((w) => (
            <a key={w.name} href="#" className="group relative rounded-3xl border border-border bg-background overflow-hidden transition-smooth hover:shadow-elegant hover:-translate-y-1">
              <div className="aspect-[4/3] relative overflow-hidden bg-secondary">
                <img src={w.img} alt={w.name} loading="lazy" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-background/90 backdrop-blur grid place-items-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4 text-foreground" />
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-wider text-accent mb-2">{w.tag}</div>
                <h3 className="font-serif text-2xl mb-2">{w.name}</h3>
                <p className="text-sm text-muted-foreground">{w.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: Code2, title: "Product Development", desc: "Sustainable, highly scalable tech products built with cutting-edge technologies." },
  { icon: TrendingUp, title: "Growth Marketing", desc: "User and revenue growth through proven, data-led marketing strategies." },
  { icon: Megaphone, title: "Digital Advertising", desc: "Strategic ad campaigns that drive conversions and maximize marketing ROI." },
  { icon: Palette, title: "UI / UX Design", desc: "Beautiful, intuitive design that creates exceptional user experiences." },
  { icon: BarChart3, title: "Data Analytics", desc: "Turn your data into actionable insights with advanced analytics and reporting." },
  { icon: ShieldCheck, title: "Security & Compliance", desc: "Ensure products are secure, compliant, and protect your users' data." },
];

function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
      <div className="grid lg:grid-cols-12 gap-12 mb-16">
        <div className="lg:col-span-5">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Services</p>
          <h2 className="font-serif text-4xl md:text-5xl text-balance">How we can help you build and grow.</h2>
        </div>
        <p className="lg:col-span-6 lg:col-start-7 text-lg text-muted-foreground">
          We partner with startups and enterprises to launch MVPs, grow traction, and scale impact — from first sketch to millionth user.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden border border-border">
        {services.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-background p-8 lg:p-10 transition-smooth hover:bg-card group">
            <Icon className="h-8 w-8 text-primary mb-6 transition-transform group-hover:-translate-y-1" />
            <h3 className="font-serif text-2xl mb-3">{title}</h3>
            <p className="text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Discover", d: "We dig into your problem, market, and users — turning vision into a sharp, validated brief." },
    { n: "02", t: "Design", d: "Concept to high-fidelity prototypes. We design for clarity, delight, and conversion." },
    { n: "03", t: "Build", d: "Senior engineers ship clean, scalable code in fast iterative cycles you can see weekly." },
    { n: "04", t: "Grow", d: "Launch is just the start. We run growth experiments to compound traction and revenue." },
  ];
  return (
    <section id="process" className="bg-primary text-primary-foreground py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Our process</p>
          <h2 className="font-serif text-4xl md:text-5xl text-balance">A simple way to ship serious work.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.n} className="border-t border-primary-foreground/20 pt-6">
              <div className="font-serif text-accent text-2xl mb-8">{s.n}</div>
              <h3 className="font-serif text-2xl mb-3">{s.t}</h3>
              <p className="text-primary-foreground/70">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 relative">
          <div className="rounded-3xl overflow-hidden shadow-elegant border border-border">
            <img src={teamImage} alt="The HallaTech team at work" loading="lazy" width={1536} height={1024} className="w-full h-auto" />
          </div>
          <div className="hidden md:block absolute -bottom-8 -right-8 rounded-2xl bg-card border border-border shadow-soft px-6 py-5 max-w-[15rem]">
            <div className="font-serif text-3xl mb-1">Est. 2021</div>
            <div className="text-sm text-muted-foreground">Crafting tech that ships and scales.</div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:pl-8">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">About us</p>
          <h2 className="font-serif text-4xl md:text-5xl text-balance leading-[1.05]">
            Build fast. <em className="italic text-primary/80">Grow smart.</em> Focus on impact.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            HallaTech is a venture studio that helps companies and founders build and grow tech products. We pair senior engineers, designers, and growth operators to launch and scale ventures that matter.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="border-t border-border pt-5">
              <div className="font-serif text-3xl text-primary">Senior</div>
              <div className="text-sm text-muted-foreground mt-1">No juniors on your project. Ever.</div>
            </div>
            <div className="border-t border-border pt-5">
              <div className="font-serif text-3xl text-primary">Embedded</div>
              <div className="text-sm text-muted-foreground mt-1">We work as your in-house team.</div>
            </div>
            <div className="border-t border-border pt-5">
              <div className="font-serif text-3xl text-primary">Outcome-led</div>
              <div className="text-sm text-muted-foreground mt-1">Shipped product, real users, real revenue.</div>
            </div>
            <div className="border-t border-border pt-5">
              <div className="font-serif text-3xl text-primary">Long-term</div>
              <div className="text-sm text-muted-foreground mt-1">Partners through growth, not just launch.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { q: "HallaTech didn't just build our product — they helped us find product–market fit. Felt like a real co-founder.", a: "Adaeze O.", r: "Founder, Soundhalla" },
    { q: "The fastest, most thoughtful team we've worked with. Shipped our MVP in 6 weeks and tripled signups in the next quarter.", a: "Kunle B.", r: "CEO, Cashwyre" },
    { q: "Beautiful design, solid engineering, and a growth playbook that actually moved numbers. Rare combination.", a: "Maya R.", r: "Head of Product, Aldora" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
      <div className="max-w-2xl mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">Kind words</p>
        <h2 className="font-serif text-4xl md:text-5xl text-balance">Founders we've helped grow.</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {quotes.map((t) => (
          <figure key={t.a} className="rounded-3xl border border-border bg-card p-8 flex flex-col justify-between transition-smooth hover:shadow-soft">
            <blockquote className="font-serif text-xl leading-snug text-balance">"{t.q}"</blockquote>
            <figcaption className="mt-8 pt-6 border-t border-border">
              <div className="font-medium">{t.a}</div>
              <div className="text-sm text-muted-foreground">{t.r}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 lg:px-10 pb-24 lg:pb-32">
      <div className="relative rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-16 lg:p-24 overflow-hidden shadow-elegant">
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm uppercase tracking-[0.2em] text-accent mb-6">Get in touch</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1] text-balance">
              Ready to start <em className="italic text-accent">your project?</em>
            </h2>
            <p className="mt-6 text-lg text-primary-foreground/70 max-w-xl">
              Whether you need a full product team or specialized growth support, we're here to help you succeed.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <a href="https://wa.me/2348056679806" className="group flex items-center justify-between rounded-2xl bg-primary-foreground/5 hover:bg-primary-foreground/10 border border-primary-foreground/15 px-6 py-5 transition-smooth">
              <div className="flex items-center gap-4">
                <MessageCircle className="h-5 w-5 text-accent" />
                <div>
                  <div className="text-xs text-primary-foreground/60">Chat with support</div>
                  <div className="font-medium">+234 805 667 9806</div>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a href="mailto:support@hallatechnologies.com" className="group flex items-center justify-between rounded-2xl bg-primary-foreground/5 hover:bg-primary-foreground/10 border border-primary-foreground/15 px-6 py-5 transition-smooth">
              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-accent" />
                <div>
                  <div className="text-xs text-primary-foreground/60">Send us email</div>
                  <div className="font-medium">support@hallatechnologies.com</div>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-md bg-primary text-primary-foreground grid place-items-center font-serif">H</span>
          <span className="font-serif text-lg">HallaTech</span>
        </div>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} HallaTech. Build fast. Grow smart.</p>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#works" className="hover:text-foreground">Work</a>
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
