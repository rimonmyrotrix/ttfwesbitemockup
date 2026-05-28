import { useState } from "react";
import {
  Star,
  ShoppingBag,
  Search,
  Heart,
  ChevronDown,
  ChevronRight,
  Check,
  Leaf,
  Zap,
  Sparkles,
  Shield,
  HeartPulse,
  Droplets,
  Sun,
  Award,
  Truck,
  RefreshCw,
  Gift,
} from "lucide-react";
import founder from "@/assets/sharktank/ALEXIOU.jpg";
import founder1 from "@/assets/sharktank/kevinHeart.jpeg";
import HERO_SHARKTANK from "@/assets/sharktank/HERO-SHARKTANK.png";
import HERO_IMAGE from "@/assets/products/HERO-IMAGE.jpeg";
import scoop from "@/assets/scoop.jpg";
import jarOriginal from "@/assets/products/GOJI BERRY.jpg";
import jarMango from "@/assets/products/STRAWBERRY.jpg";
import logo from "@/assets/logo/LOGO.png";
import jarPineapple from "@/assets/products/PINEAPPLE.jpg";
import jarElderberry from "@/assets/products/ELDERBERRY.jpg";
import jarDragon from "@/assets/products/DRAGONFRUIT.jpg";

const products = [
  { name: "Original", tagline: "Pure wildcrafted", img: jarOriginal },
  { name: "Mango", tagline: "Tropical & smooth", img: jarMango },
  { name: "Pineapple", tagline: "Bright & zesty", img: jarPineapple },
  { name: "Elderberry", tagline: "Immunity favorite", img: jarElderberry },
  { name: "Dragon Fruit", tagline: "Antioxidant-rich", img: jarDragon },
];

const benefits = [
  { icon: Zap, label: "Daily Energy" },
  { icon: Leaf, label: "Gut Health" },
  { icon: Sparkles, label: "Glowing Skin" },
  { icon: Shield, label: "Immune Support" },
  { icon: HeartPulse, label: "Overall Wellness" },
];

const faqs = [
  {
    q: "How do I store my sea moss gel?",
    a: "Refrigerate after opening and always use a clean spoon. Keeps fresh for up to 4 weeks chilled.",
  },
  {
    q: "How much should I take per day?",
    a: "We recommend 2 tablespoons per day. Enjoy it in smoothies, tea, juice, yogurt, oats, or straight from the spoon.",
  },
  {
    q: "Is it vegan and gluten free?",
    a: "Yes. Every jar is vegan, gluten free, non-GMO, and soy free.",
  },
  {
    q: "Where does your sea moss come from?",
    a: "Wildcrafted and sustainably sourced from Caribbean waters, then prepared using Bahamian traditions.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely. Skip, swap, or cancel anytime — no questions, no penalties.",
  },
];

const reviews = [
  {
    name: "Jasmine R.",
    text: "My morning ritual. Skin glowing, energy steady, no more 3pm crash.",
    rating: 5,
  },
  {
    name: "Marcus T.",
    text: "Subscribed after one jar. The mango is unreal in smoothies.",
    rating: 5,
  },
  {
    name: "Aaliyah B.",
    text: "Saw it on Shark Tank, tried it, never looked back. Real quality.",
    rating: 5,
  },
];

const press = [
  "AS SEEN ON SHARK TANK",
  "FORBES",
  "ESSENCE",
  "MEN'S HEALTH",
  "BLAVITY",
  "VOGUE",
];

const ProductCard = ({ p }: { p: (typeof products)[0] }) => (
  <article className="card-soft group overflow-hidden transition hover:shadow-elegant">
    <div className="relative aspect-square overflow-hidden bg-cream-deep">
      <img
        src={p.img}
        alt={`Sea Moss Gel ${p.name}`}
        loading="lazy"
        width={1024}
        height={1024}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <button
        aria-label="Add to wishlist"
        className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-background/90 text-primary backdrop-blur transition hover:bg-background"
      >
        <Heart className="h-4 w-4" />
      </button>
      <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-primary-foreground">
        Wildcrafted
      </span>
    </div>
    <div className="space-y-4 p-6">
      <div>
        <h3 className="font-display text-2xl text-primary">
          Sea Moss Gel — {p.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {p.tagline} · 16 oz
        </p>
      </div>
      <div className="flex items-center gap-1 text-gold">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
        <span className="ml-2 text-xs text-muted-foreground">4.9 (2.1k)</span>
      </div>
      <div className="grid grid-cols-2 gap-2 pt-2">
        <button className="rounded-full border border-primary/20 px-4 py-3 text-left transition hover:border-primary">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
            One-time
          </div>
          <div className="mt-0.5 flex items-center justify-between">
            <span className="font-display text-lg text-primary">$41.13</span>
            <ShoppingBag className="h-4 w-4 text-primary" />
          </div>
        </button>
        <button className="rounded-full bg-primary px-4 py-3 text-left text-primary-foreground transition hover:bg-teal-deep">
          <div className="text-[10px] uppercase tracking-wider opacity-70">
            Subscribe
          </div>
          <div className="mt-0.5 flex items-center justify-between">
            <span className="font-display text-lg">$34.96</span>
            <RefreshCw className="h-4 w-4" />
          </div>
        </button>
      </div>
      <p className="text-center text-[11px] text-muted-foreground">
        Subscribe & save 10% · Cancel anytime
      </p>
    </div>
  </article>
);

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="font-display text-lg text-primary sm:text-xl">{q}</span>
        <ChevronDown
          className={`h-5 w-5 text-primary transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="pb-6 pr-12 leading-relaxed text-muted-foreground">{a}</p>
      )}
    </div>
  );
};
const Index = () => {
  return (
<div className="min-h-screen bg-background text-foreground">
  <div className="sticky top-0 z-50">
    {/* Announcement bar */}
    <div className="bg-primary text-primary-foreground">
        <div className="container-page flex items-center justify-center gap-2 py-2.5 text-center text-xs font-medium sm:text-[13px]">
          <Truck className="h-3.5 w-3.5 shrink-0" />
          <span>
            Free shipping over $100 · Subscribe & save 10% · Buy one, get one
            free
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-primary/10 bg-background/95 backdrop-blur-md">
        <nav className="container-full grid h-[4.5rem] grid-cols-[auto_1fr_auto] items-center gap-3 sm:h-20 sm:gap-6">
          {/* Left logo */}
          <a
            href="#"
            className="flex h-12 w-[155px] items-center justify-center overflow-hidden rounded-xl bg-primary px-3 shadow-sm transition hover:scale-[1.02] sm:h-14 sm:w-[220px] lg:w-[250px]"
            aria-label="The Transformation Factory homepage"
          >
            <img
              src={logo}
              alt="The Transformation Factory"
              className="block h-auto w-[118px] max-w-none object-contain sm:w-[160px] lg:w-[175px]"
            />
          </a>

          {/* Center nav links */}
          <div className="hidden items-center justify-center gap-9 md:flex">
            <a
              href="#shop"
              className="text-sm font-medium text-primary transition hover:text-teal-deep"
            >
              Shop
            </a>

            <a
              href="#quiz"
              className="text-sm font-medium text-primary transition hover:text-teal-deep"
            >
              Find Your Flavor
            </a>

            <a
              href="#benefits"
              className="text-sm font-medium text-primary transition hover:text-teal-deep"
            >
              Benefits
            </a>

            <a
              href="#story"
              className="text-sm font-medium text-primary transition hover:text-teal-deep"
            >
              Our Story
            </a>
          </div>

          {/* Right icons */}
          <div className="flex items-center justify-end gap-3 text-primary sm:gap-5">
            <button aria-label="Search" className="transition hover:text-teal-deep">
              <Search className="h-5 w-5" />
            </button>

            <button
              aria-label="Wishlist"
              className="hidden transition hover:text-teal-deep sm:block"
            >
              <Heart className="h-5 w-5" />
            </button>

            <button
              aria-label="Cart"
              className="relative transition hover:text-teal-deep"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-bold text-primary">
                2
              </span>
            </button>
          </div>
        </nav>
      </header>
    </div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-seafoam/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cream-deep/70 blur-3xl" />

        <div className="container-full relative py-8 sm:py-10 lg:py-12">
          <div className="rounded-[2rem] bg-background/55 p-4 shadow-soft backdrop-blur-sm sm:p-6 lg:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
              {/* Copy side */}
              <div className="order-1 flex flex-col">
                <p className="eyebrow mb-4">
                  Wildcrafted Sea Moss · Fruit-Forward Daily Wellness
                </p>

                <h1 className="max-w-3xl font-display text-4xl leading-[1.03] text-primary sm:text-5xl lg:text-6xl">
                  A daily sea moss ritual that fits your life.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Enjoy one daily scoop of fruit-forward Sea Moss Gel, crafted
                  to support your wellness routine with 92 naturally occurring
                  minerals and real fruit flavor.
                </p>

                <p className="mt-5 max-w-xl text-sm font-medium text-primary/80 sm:text-base">
                  Founder-led. Seen on Shark Tank. Trusted by over 1M customers.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a href="#shop" className="btn-primary">
                    Shop Sea Moss Gel
                  </a>

                  <a href="#quiz" className="btn-outline">
                    Find Your Flavor
                  </a>
                </div>
              </div>

              {/* Product image side */}
              <div className="order-2 lg:row-span-2">
                <div className="relative">
                  <div className="absolute -right-6 -top-6 hidden h-56 w-56 rounded-full bg-seafoam/50 blur-3xl lg:block" />

                  <img
                    src={HERO_IMAGE}
                    alt="Fruit-forward Sea Moss Gel in a daily wellness routine"
                    width={1400}
                    height={1400}
                    className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-center shadow-elegant sm:aspect-[5/4] lg:aspect-[4/5] lg:min-h-[620px]"
                  />

                  <div className="absolute left-4 top-4 rounded-2xl bg-background/95 p-4 shadow-soft backdrop-blur-sm sm:left-5 sm:top-5 sm:p-5">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-full bg-seafoam-soft">
                        <Droplets className="h-5 w-5 text-primary" />
                      </div>

                      <div>
                        <div className="font-display text-lg text-primary">
                          92 Minerals
                        </div>
                        <div className="text-xs text-muted-foreground">
                          In every daily scoop
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/90 p-4 shadow-soft backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-xs">
                    <p className="text-sm font-medium text-primary">
                      Sea Moss Gel made simple.
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Real fruit flavor. One daily scoop. Easy to keep in your
                      routine.
                    </p>
                  </div>
                </div>
              </div>

              {/* Proof side */}
              <div className="order-3 flex flex-col gap-5 lg:order-3">
                <div className="rounded-2xl border border-primary/10 bg-background/70 p-4 shadow-card">
                  <p className="text-sm text-muted-foreground">
                    92 minerals per serving · Real fruit flavors · Simple daily
                    routine
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5 text-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                      <span className="ml-1 text-primary">4.9/5</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      1M+ served
                    </div>

                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      500K+ community
                    </div>
                  </div>
                </div>

                {/* Shark Tank / founder proof */}
                <a
                  href="#story"
                  className="group grid overflow-hidden rounded-[1.5rem] border border-primary/10 bg-cream-deep shadow-card transition hover:-translate-y-0.5 hover:shadow-soft sm:grid-cols-[1fr_0.9fr]"
                >
                  <div className="flex flex-col justify-center p-5 sm:p-6">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-background px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                      <Award className="h-3.5 w-3.5" />
                      As Seen on Shark Tank
                    </span>

                    <h3 className="mt-4 font-display text-2xl leading-tight text-primary">
                      From a family ritual to a wellness movement.
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      The Transformation Factory was built to make sea moss
                      easier, better-tasting, and simple to add to your daily
                      routine.
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
                      Meet the founder
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>

                  <div className="relative min-h-[190px] overflow-hidden sm:min-h-full">
                    <img
                      src={HERO_SHARKTANK}
                      alt="The Transformation Factory on Shark Tank"
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-primary/10" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 92 Minerals · One Daily Scoop */}
      <section className="border-y border-border bg-cream">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src={scoop}
              alt="A spoon of golden sea moss gel beside raw wildcrafted sea moss"
              width={1200}
              height={1200}
              loading="lazy"
              className="aspect-square w-full rounded-[2rem] object-cover shadow-soft"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">Nature's multivitamin</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
              92 Minerals.
              <br />
              <span className="italic">One Daily Scoop.</span>
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Of the 102 minerals your body needs, sea moss naturally contains
              92. That's why we built one simple ritual you'll actually keep.
            </p>
            <div className="mt-10 grid grid-cols-5 gap-3 sm:gap-4">
              {benefits.map((b) => (
                <div key={b.label} className="flex flex-col items-center text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-seafoam-soft text-primary sm:h-16 sm:w-16">
                    <b.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>
                  <span className="mt-3 text-[11px] font-medium leading-tight text-primary sm:text-xs">
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs italic text-muted-foreground">
              *Supports daily energy, gut health, skin, immunity, and overall
              wellness.
            </p>
          </div>
        </div>
      </section>

      {/* Press strip */}
      <section className="bg-background py-10">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs font-medium tracking-[0.2em] text-muted-foreground sm:gap-x-14">
            {press.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section id="shop" className="bg-cream-deep py-20">
        <div className="container-page">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Shop the collection</p>
              <h2 className="mt-2 font-display text-4xl text-primary">
                Five flavours. One simple daily ritual.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Choose the flavour that feels easiest to enjoy. Each jar is made
              to fit into the routine you already have.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.name} p={p} />
            ))}
            <div className="card-soft hidden flex-col items-center justify-center bg-gradient-teal p-8 text-center text-primary-foreground lg:flex">
              <Gift className="mb-4 h-10 w-10" />
              <h3 className="font-display text-2xl">Bundle & save</h3>
              <p className="mt-2 text-sm opacity-80">
                Build your 3-jar variety pack and save 20%.
              </p>
              <a
                href="#bundles"
                className="mt-6 rounded-full bg-background px-6 py-3 text-sm text-primary"
              >
                Build a bundle
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz */}
      <section id="quiz" className="bg-background py-20">
        <div className="container-page">
          <div className="card-soft mx-auto max-w-4xl overflow-hidden bg-gradient-hero p-10 text-center sm:p-16">
            <p className="eyebrow">Not sure where to start?</p>
            <h2 className="mt-3 font-display text-4xl text-primary">
              Find your flavor in 30 seconds.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              Answer 4 quick questions about your goals and taste. We'll match
              you to the right jar.
            </p>
            <a href="#" className="btn-primary mt-8">
              Find Your Flavor
            </a>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-cream py-14">
        <div className="container-page grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {[
            { l: "Wildcrafted", s: "Sustainably sourced" },
            { l: "Vegan", s: "Gluten free · Non-GMO" },
            { l: "Soy Free", s: "Clean ingredients" },
            { l: "Caribbean Sourced", s: "Bahamian tradition" },
          ].map((b) => (
            <div key={b.l} className="rounded-2xl bg-background p-5 shadow-card">
              <Leaf className="mx-auto h-6 w-6 text-primary" />
              <div className="mt-3 font-display text-lg text-primary">
                {b.l}
              </div>
              <div className="text-xs text-muted-foreground">{b.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Founder */}
      <section id="story" className="bg-background py-20 sm:py-24 lg:py-28">
        <div className="container-full">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
            {/* Left side: two smaller founder / Shark Tank images */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Main image */}
              <div className="relative overflow-hidden rounded-[2rem] shadow-elegant">
                <img
                  src={founder1}
                  alt="Alexio Gibson on Shark Tank"
                  className="aspect-[4/5] w-full object-cover object-center sm:aspect-[3/4] lg:aspect-[4/5]"
                  loading="lazy"
                />
              </div>

              {/* Second image */}
              <div className="relative overflow-hidden rounded-[2rem] shadow-elegant">
                <img
                  src={founder}
                  alt="The Transformation Factory Shark Tank moment"
                  className="aspect-[4/5] w-full object-cover object-center sm:aspect-[3/4] lg:aspect-[4/5]"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right side: text content */}
            <div className="max-w-xl">
              <p className="eyebrow mb-4">Our Founder</p>

              <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl">
                Rooted in family, built for real life.
              </h2>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Alexio Gibson grew up with sea moss as part of everyday life.
                  Long before it became a wellness trend, it was something
                  passed through family, routine, and tradition.
                </p>

                <p>
                  He built The Transformation Factory to make that ritual easier
                  to start and easier to repeat. No complicated reset. No
                  confusing routine. Just Sea Moss Gel made for real daily use.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-4 rounded-2xl bg-cream-deep p-6">
                <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full bg-background">
                  <Award className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h3 className="font-display text-lg text-primary">
                    Featured on Shark Tank
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Backed by a community of 500,000+
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription */}
      <section className="bg-gradient-teal py-20 text-primary-foreground">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] opacity-70">
              Subscribe & save
            </p>
            <h2 className="mt-3 font-display text-4xl">
              Your routine, on autopilot.
            </h2>
            <p className="mt-5 max-w-md opacity-80">
              Set your cadence and keep your routine stocked. Skip, swap, or
              cancel anytime.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: RefreshCw, t: "Save 10%", s: "Every order, forever" },
              { icon: Truck, t: "Free shipping", s: "On every subscription" },
              { icon: Sparkles, t: "Member perks", s: "Early access & gifts" },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl bg-background/10 p-6 backdrop-blur">
                <s.icon className="h-6 w-6" />
                <div className="mt-4 font-display text-xl">{s.t}</div>
                <div className="mt-1 text-sm opacity-70">{s.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards */}
      <section className="bg-cream py-16">
        <div className="container-page card-soft flex flex-col items-center justify-between gap-6 bg-background p-10 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-5">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-seafoam-soft">
              <Gift className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-2xl text-primary">
                Earn rewards on every order
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Join Moss Club — points, perks, and birthday gifts.
              </p>
            </div>
          </div>
          <a href="#" className="btn-primary">
            Join free
          </a>
        </div>
      </section>

      {/* Reviews */}
      <section id="benefits" className="bg-background py-20">
        <div className="container-page">
          <div className="mb-12 text-center">
            <p className="eyebrow">Real results</p>
            <h2 className="mt-2 font-display text-4xl text-primary">
              Made for routines customers come back to.
            </h2>
            <div className="mt-4 flex items-center justify-center gap-2 text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
              <span className="ml-2 text-sm text-primary">
                4.9 / 5 from 12,400 reviews
              </span>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="card-soft p-7">
                <div className="flex gap-0.5 text-gold">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-snug text-primary">
                  "{r.text}"
                </blockquote>
                <figcaption className="mt-6 text-sm text-muted-foreground">
                  — {r.name}, verified buyer
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Bundles */}
      <section id="bundles" className="bg-seafoam-soft py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Build your bundle</p>
            <h2 className="mt-2 font-display text-4xl text-primary">
              Mix 3 jars. Build your routine.
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Try every flavor without committing to a single one. Build a
              3-pack and we'll send them in our signature cream packaging.
            </p>
            <a href="#shop" className="btn-primary mt-8">
              Build your bundle
            </a>
          </div>
          <div className="flex justify-center gap-3">
            {[jarOriginal, jarMango, jarDragon].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                loading="lazy"
                width={400}
                height={400}
                className="aspect-square w-1/3 rounded-2xl object-cover shadow-card"
                style={{ transform: `rotate(${(i - 1) * 6}deg)` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="bg-background py-20">
        <div className="container-page">
          <div className="mb-12 text-center">
            <p className="eyebrow">How to use</p>
            <h2 className="mt-2 font-display text-4xl text-primary sm:text-5xl">
              2 tablespoons. Any way you like.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              "Smoothies",
              "Tea",
              "Juice",
              "Yogurt",
              "Oats",
              "Straight from the spoon",
            ].map((u) => (
              <div
                key={u}
                className="card-soft flex flex-col items-center gap-3 p-6 text-center"
              >
                <div className="grid h-12 w-12 place-items-center rounded-full bg-seafoam-soft">
                  <Sun className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-primary">{u}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Refrigerate after opening · Use a clean spoon · Best within 4 weeks
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-20">
        <div className="container-page mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-2 font-display text-4xl text-primary sm:text-5xl">
              Questions, answered.
            </h2>
          </div>
          <div>
            {faqs.map((f) => (
              <FaqItem key={f.q} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-teal py-24 text-primary-foreground">
        <div className="container-page text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-70">
            Start today
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
            Start simple. Stay consistent. {" "}
            <span className="italic">Let the routine do the work.</span>
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#shop"
              className="rounded-full bg-background px-8 py-4 text-sm font-medium text-primary transition hover:opacity-90"
            >
              Choose My Sea Moss Gel
            </a>
            <a
              href="#quiz"
              className="rounded-full border border-primary-foreground/30 px-8 py-4 text-sm font-medium transition hover:bg-primary-foreground/10"
            >
              Take the Quiz
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-deep py-16 text-primary-foreground/80">
        <div className="container-full grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-display text-xl text-primary-foreground">
              The Transformation Factory
            </div>
            <p className="mt-4 text-sm opacity-70">
              Wildcrafted sea moss gel from Caribbean waters, prepared the
              Bahamian way.
            </p>
          </div>
          {[
            {
              t: "Shop",
              l: ["All Products", "Bundles", "Subscribe & Save", "Gift Cards"],
            },
            { t: "Learn", l: ["Our Story", "Benefits", "How to Use", "FAQ"] },
            { t: "Support", l: ["Contact", "Shipping", "Returns", "Rewards"] },
          ].map((c) => (
            <div key={c.t}>
              <div className="text-xs font-medium uppercase tracking-wider text-primary-foreground">
                {c.t}
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {c.l.map((i) => (
                  <li key={i}>
                    <a href="#" className="opacity-70 hover:opacity-100">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="container-full mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/10 pt-6 text-xs opacity-60">
          <span>© 2026 The Transformation Factory. All rights reserved.</span>
          <span>Vegan · Gluten Free · Non-GMO · Soy Free</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
