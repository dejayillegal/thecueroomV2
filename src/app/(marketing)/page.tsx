// app/(marketing)/page.tsx
// Tailwind + lucide-react required

"use client";

import {
  Image as ImageIcon,
  Sparkles,
  ShieldCheck,
  Lock,
  Newspaper,
  MapPin,
  Settings2,
  Users2,
} from "lucide-react";
import Link from 'next/link';

type Card = {
  title: string;
  desc: string;
  href?: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const CARDS: Card[] = [
  {
    title: "AI Cover Art",
    desc: "Generate unique cover art from vibe, genre, and a short prompt.",
    href: "/dashboard/cover-art",
    Icon: ImageIcon,
  },
  {
    title: "AI Meme Generator",
    desc: "Turn prompts into on-brand memes—safe and shareable.",
    href: "/dashboard/meme-generator",
    Icon: Sparkles,
  },
  {
    title: "AI Artist Verification",
    desc: "Gemini-assisted checks keep the community pro; re-check supported.",
    href: "/dashboard/admin",
    Icon: ShieldCheck,
  },
  {
    title: "Secure Auth & Tiered Access",
    desc: "Private dashboard after approval; robust loading/empty/error states.",
    href: "/dashboard",
    Icon: Lock,
  },
  {
    title: "Curated News Rail",
    desc: "Categories: Electronic, Techno, House, Underground, Industry, Production/Education (regions India/Asia/Europe).",
    href: "/dashboard/news",
    Icon: Newspaper,
  },
  {
    title: "Gig Radar",
    desc: "Discover underground gig opportunities—Bangalore-first, global by design.",
    href: "/dashboard/gig-radar",
    Icon: MapPin,
  },
  {
    title: "Admin Console",
    desc: "Approve artists, manage flags & content ops, monitor system health.",
    href: "/dashboard/admin",
    Icon: Settings2,
  },
  {
    title: "Invite-Only Community",
    desc: "A focused space for serious techno/house creators.",
    href: "/dashboard/community",
    Icon: Users2,
  },
];

function FeatureCards() {
  return (
    <section
      aria-labelledby="features-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16"
    >
      <h2 id="features-heading" className="sr-only">
        thecueRoom AI Studio features
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map(({ title, desc, href, Icon }) => (
          <div
            key={title}
            className="group relative flex h-full flex-col justify-start rounded-none border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <div className="absolute left-0 top-0 h-full w-[3px] bg-primary opacity-80" />
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function HomeHeroWithFeatures() {
  return (
    <main>
      {/* Hero / Intro */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
          Welcome to <span className="text-primary">thecueRoom</span>
        </h1>

        <p className="mt-4 text-lg text-muted-foreground">
          an AI-powered studio and community for underground techno and house artists.
        </p>
        <p className="mt-2 text-lg text-muted-foreground">
          Create with smart tools, stay verified and scam-free, and tap into a curated feed of underground
          news, gigs, and culture.
        </p>
        <p className="mt-4 text-base italic text-muted-foreground/90">
          Where music meets machine, and the underground stays pure.
        </p>
      </section>

      {/* Features grid */}
      <FeatureCards />
    </main>
  );
}
