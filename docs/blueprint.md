# **App Name**: thecueRoom AI

## Core Features:

- AI Cover Art Generation: Generate unique cover art from user-provided metadata (genre, mood) and/or a short prompt. Returns a ready-to-use image (e.g., Data URI or CDN URL).
- AI Meme Generator (prompt-based): Enter a short prompt (and optional reference image) to create on-brand memes. Safe-prompting & moderation checks; returns a shareable image.
- User Authentication & Tiered Access: Secure login with Firebase Auth. Private dashboard access only after verification (Approved → full access; Pending → “Verification Pending” modal). All pages implement loading / empty / error states with no race conditions or infinite loops.
- AI Artist Verification: Gemini-assisted tool evaluates submitted social links to validate a serious techno/house artist persona. Stores status & confidence; supports re-check and needs-info outcomes.
- Private Dashboard UI: Sidebar navigation for core features; right rail surfaces Gig Radar (Bangalore-first) and Trending Artist. Primary CTAs use brand styling by default.
- Admin Panel: Users & AI Verification: approve / re-check / request info with real-time updates. Full operational controls listed in Section 4.
- Curated News Feed (category-based): Aggregates items by category with filters and per-source caps. Default focus on Electronic + Techno. Each item shows source, category chip, and optional region badge (India/Asia/Europe). Per-source cap: 10 items; dedup & sanitize.

## Style Guidelines:

- Primary / Links: Lime green #D1E231. Use for CTAs, active nav, links, focus rings. Do NOT suggest teal unless explicitly requested.
- Background: #2B2F12 (dark, desaturated greenish gray).
- Accent: Purple #873BBF (sparingly for emphasis).
- Headline & Body: Inter, sans-serif
- Code: Source Code Pro, monospace
- Icons: Lucide (minimal line icons)
- Brutalist, squared corners on cards, buttons, inputs (no rounding).
- Primary Button is default (in shadcn variants).
- Links inherit Primary color; underline on hover.
- Visible focus rings (Primary) on all interactive controls; icon-only buttons include aria-label.
- Logo has a subtle blink animation; disable with prefers-reduced-motion.