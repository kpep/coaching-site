'use client';
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Check, Calendar, Sparkles, ArrowRight, Mail, Phone, Instagram, Facebook, Linkedin, Quote, Star } from "lucide-react";

/*
  Kelly Coaching — Single‑file React site
  --------------------------------------
  ✅ TailwindCSS styling
  ✅ shadcn/ui components
  ✅ Framer Motion animations
  ✅ Accessible, mobile‑first layout
  ✅ Placeholder copy tailored to your life‑coaching offer
  ✅ Inline TODOs where to customize name, offers, links, colors

  HOW TO USE
  1) Replace the brand variables below (brandName, tagline, etc.).
  2) Swap links for Calendly / email / socials.
  3) Deploy on Vercel/Netlify or drop into a Next.js page.
  4) Connect the contact form to Formspree/Resend/Netlify Forms (notes below).
*/

const brand = {
  brandName: "Clarity & Momentum Coaching", // TODO: your business name
  coachName: "Kelly Pepping", // TODO
  tagline: "Get unstuck. Build the life you actually want.",
  cta: "Book a free discovery call",
  calendly: "https://calendly.com/your-link/clarity-call", // TODO
  email: "hello@yourdomain.com", // TODO
  phone: "(555) 123-4567", // TODO
  socials: {
    instagram: "https://instagram.com/yourhandle",
    facebook: "https://facebook.com/yourpage",
    linkedin: "https://linkedin.com/in/yourprofile",
  },
};

const packages = [
  {
    name: "Kickstart",
    price: "$249",
    cadence: "one-time",
    features: [
      "90‑minute deep‑dive session",
      "Personalized roadmap PDF",
      "1 follow‑up accountability check‑in",
    ],
    highlight: false,
  },
  {
    name: "Momentum (Most Popular)",
    price: "$299/mo",
    cadence: "3‑month container",
    features: [
      "Bi‑weekly 60‑min sessions",
      "As‑needed text/voice support",
      "Habits & metrics dashboard",
      "Tailored resources & exercises",
    ],
    highlight: true,
  },
  {
    name: "Breakthrough VIP",
    price: "$1,299",
    cadence: "one‑month sprint",
    features: [
      "Weekly 90‑min intensives",
      "Priority async coaching",
      "Custom action playbook",
      "Post‑sprint integration plan",
    ],
    highlight: false,
  },
];

const faqs = [
  {
    q: "What types of clients do you work with?",
    a: "High‑achieving, heart‑centered people who are ready to move from overthinking to consistent, aligned action—career pivots, new habits, confidence, boundaries, entrepreneurship starts, and creative goals.",
  },
  {
    q: "How is this different from therapy?",
    a: "Therapy often explores the 'why' behind patterns. Coaching focuses on the 'what now'—clarifying goals, building systems, and taking brave action with accountability.",
  },
  {
    q: "Do you offer a free consult?",
    a: "Yes. We’ll use 20–30 minutes to get clear on your goals and see if we’re a fit. No pressure, no hard sell.",
  },
  {
    q: "Where do sessions happen?",
    a: "Zoom by default; phone is available. In‑person in Houston by request.",
  },
];

const testimonials = [
  {
    quote:
      "I went from paralyzed by options to launching my side business in eight weeks. Kelly’s blend of warmth and decisiveness kept me moving forward.",
    name: "Samantha R.",
    role: "Product Designer",
  },
  {
    quote:
      "The momentum tracker and tiny habits we built have been life‑changing. I’m finally consistent with the things that matter.",
    name: "Adrian T.",
    role: "Wellness Entrepreneur",
  },
  {
    quote:
      "I showed up scared. I left with clarity and a plan I believe in. Best investment I’ve made in myself in years.",
    name: "Maya L.",
    role: "Marketing Lead",
  },
];

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-10">
      {eyebrow && <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{eyebrow}</div>}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
      {subtitle && <p className="text-muted-foreground mt-3 leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="font-semibold text-lg flex items-center gap-2">
          <Sparkles className="w-5 h-5" /> {brand.brandName}
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#offers" className="hover:underline">Packages</a>
          <a href="#process" className="hover:underline">How it works</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#faq" className="hover:underline">FAQ</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href={brand.calendly} target="_blank" rel="noreferrer">
            <Button size="sm" className="rounded-2xl">{brand.cta}</Button>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="pt-28 md:pt-32 pb-10 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Coaching for clarity, confidence, and consistent action
          </motion.h1>
          <p className="text-lg text-muted-foreground mt-5 leading-relaxed">
            You don’t need another self‑help rabbit hole. You need a partner who helps you decide, focus, and follow through.
            I combine compassionate presence with no‑nonsense structure so you can move from stuck to unstoppable.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href={brand.calendly} target="_blank" rel="noreferrer">
              <Button size="lg" className="rounded-2xl">
                <Calendar className="w-4 h-4 mr-2" /> {brand.cta}
              </Button>
            </a>
            <a href="#offers">
              <Button variant="outline" size="lg" className="rounded-2xl">
                See packages <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="w-4 h-4" /> Client‑loved frameworks • Flexible scheduling • Houston & remote
          </div>
        </div>
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Free Clarity Call</CardTitle>
          </CardHeader>
          <CardContent>
            <LeadForm />
            <p className="text-xs text-muted-foreground mt-3">
              Prefer email? <a className="underline" href={`mailto:${brand.email}`}>{brand.email}</a>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function LeadForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => setStatus("sent"), 800); // mock submit; replace with real endpoint
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input placeholder="Full name" required name="name" />
        <Input placeholder="Email" type="email" required name="email" />
      </div>
      <Input placeholder="What do you want help with? (career, habits, confidence, etc.)" name="topic" />
      <Textarea placeholder="Tell me a bit about your goals" rows={4} name="message" />
      <Button type="submit" className="w-full rounded-2xl" disabled={status !== "idle"}>
        {status === "idle" && "Request your free call"}
        {status === "submitting" && "Sending…"}
        {status === "sent" && "Sent ✓"}
      </Button>
      <p className="text-xs text-muted-foreground">
        By submitting, you agree to be contacted about coaching services. No spam.
      </p>
      {/* FORM HOOKUP NOTES:
          - Formspree: set the action to your endpoint and method="POST"
          - Netlify: add netlify and name attributes, e.g., <form name="lead" netlify>
          - Resend/Email: handle via API route in Next.js
      */}
    </form>
  );
}

function Socials() {
  return (
    <div className="flex items-center gap-4">
      <a aria-label="Email" href={`mailto:${brand.email}`} className="opacity-80 hover:opacity-100"><Mail className="w-5 h-5" /></a>
      <a aria-label="Phone" href={`tel:${brand.phone}`} className="opacity-80 hover:opacity-100"><Phone className="w-5 h-5" /></a>
      <a aria-label="Instagram" href={brand.socials.instagram} className="opacity-80 hover:opacity-100"><Instagram className="w-5 h-5" /></a>
      <a aria-label="Facebook" href={brand.socials.facebook} className="opacity-80 hover:opacity-100"><Facebook className="w-5 h-5" /></a>
      <a aria-label="LinkedIn" href={brand.socials.linkedin} className="opacity-80 hover:opacity-100"><Linkedin className="w-5 h-5" /></a>
    </div>
  );
}

function Offers() {
  return (
    <section id="offers" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="Packages"
          title="Choose your level of support"
          subtitle="Start small and focused, sustain momentum with structure, or sprint to a breakthrough."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((p) => (
            <Card key={p.name} className={"relative " + (p.highlight ? "ring-2 ring-primary" : "") }>
              {p.highlight && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full">Most popular</Badge>
              )}
              <CardHeader>
                <CardTitle className="flex items-end justify-between">
                  <span>{p.name}</span>
                  <span className="text-xl font-bold">{p.price}</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">{p.cadence}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5" /> <span>{f}</span></li>
                  ))}
                </ul>
                <a href={brand.calendly} target="_blank" rel="noreferrer">
                  <Button className="w-full mt-4 rounded-2xl">{brand.cta}</Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle
          eyebrow="How it works"
          title="Simple, doable, energizing"
          subtitle="We keep your plan lean and your actions clear. No fluff."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            step: "1",
            title: "Clarity",
            text: "Define the goal, name the blockers, choose the smallest next moves.",
          }, {
            step: "2",
            title: "Momentum",
            text: "Build tiny, compounding habits and track progress with a dashboard.",
          }, {
            step: "3",
            title: "Support",
            text: "Accountability with compassion—celebrate wins, course‑correct fast.",
          }].map((s) => (
            <Card key={s.step}>
              <CardHeader>
                <Badge variant="secondary" className="rounded-full">Step {s.step}</Badge>
                <CardTitle className="mt-1">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{s.text}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <SectionTitle eyebrow="About" title={`Hi, I’m ${brand.coachName}.`} />
          <p className="text-muted-foreground leading-relaxed">
            I’m a certified life coach with a background in operations and change work. Clients come to me when they’re ready to stop postponing the life they want. Together, we get crystal‑clear on what matters, lower the activation energy, and build the systems that make consistency feel natural.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            <li className="flex gap-2 items-start"><Check className="w-4 h-4 mt-0.5" /> Trauma‑informed & accountability‑forward</li>
            <li className="flex gap-2 items-start"><Check className="w-4 h-4 mt-0.5" /> Blends mindset, strategy, and behavior design</li>
            <li className="flex gap-2 items-start"><Check className="w-4 h-4 mt-0.5" /> Flexible pricing & payment plans available</li>
          </ul>
          <div className="mt-6"><Socials /></div>
        </div>
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {/* Placeholder image block; replace with a brand photograph */}
            <div className="aspect-square bg-gradient-to-br from-rose-100 via-white to-teal-100 flex items-center justify-center">
              <span className="text-sm text-muted-foreground">Add your photo or brand image</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="Results" title="What clients say" />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <Quote className="w-6 h-6 opacity-40" />
                <p className="mt-3 leading-relaxed">{t.quote}</p>
                <div className="mt-4 text-sm font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle eyebrow="FAQ" title="You might be wondering…" />
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem value={`item-${i}`} key={i}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <SectionTitle
            eyebrow="Next step"
            title="Let’s talk about your goals"
            subtitle="Fill this out and I’ll reach out within 1 business day."
          />
          <LeadForm />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Prefer to just book?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Grab time directly on my calendar.</p>
            <a href={brand.calendly} target="_blank" rel="noreferrer">
              <Button className="mt-3 rounded-2xl"><Calendar className="w-4 h-4 mr-2" /> {brand.cta}</Button>
            </a>
            <div className="mt-6 space-y-1 text-sm">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> <a className="underline" href={`mailto:${brand.email}`}>{brand.email}</a></div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> <a className="underline" href={`tel:${brand.phone}`}>{brand.phone}</a></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 bg-white border-t">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} {brand.brandName}. All rights reserved.</div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="rounded-full">Trauma‑informed</Badge>
          <Badge variant="secondary" className="rounded-full">Inclusive</Badge>
          <Badge variant="secondary" className="rounded-full">Confidential</Badge>
        </div>
      </div>
    </footer>
  );
}

export default function CoachingSite() {
  return (
    <main className="font-sans antialiased text-slate-900 bg-white">
      <Nav />
      <Hero />
      <Offers />
      <Process />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
