# Design System & UI/UX Guidelines: Van Thai Karaoke Tour (`design.md`)

**Target Framework:** Astro + Tailwind CSS (Mobile-First Responsive Design)  
**Visual Direction:** Energetic Thai Hospitality & VIP Group Travel — blending the bold **Electric Yellow (`#FDE047` / `#FACC15`)** from the brand logo with the trustworthy **Deep Royal Navy (`#0A2463`)** and **Sky Cyan (`#0284C7`)** from the promotional hero banner.

---

## 1. Visual Analysis & Brand Color System

Based on the existing **VANTHAI Karaoke Tour** logo (vibrant yellow block typography with dark outline) and the promotional banner (deep navy brush strokes, golden-yellow accents, bright sky blues, and crisp white Toyota Commuter VIP van), the color palette is engineered for **high contrast, outdoor mobile readability, and strong call-to-action (CTA) conversion**.

### Color Tokens (Tailwind CSS Configuration)

Add these custom color tokens to `tailwind.config.mjs` (or `@theme` in Tailwind v4):

| Role | Token Name | Hex Code | Usage & Accessibility Notes |
| :--- | :--- | :--- | :--- |
| **Primary Brand (Navy)** | `brand-navy` | `#0A2463` | Header bar (if dark mode/transparent), primary headings, footer background, high-trust containers. |
| **Primary Hover / Deep** | `brand-navy-dark` | `#06163D` | Hover states for navy buttons, dark overlays on hero images. |
| **Brand Accent (Yellow)** | `brand-yellow` | `#FFE600` | Matches logo `VANTHAI` fill. Use for high-priority CTA buttons, badges, and key highlights. **Always pair with `#0F172A` or `#0A2463` text** (never white text). |
| **Brand Yellow Hover** | `brand-yellow-hover`| `#EAB308` | Hover/active state for yellow CTA buttons. |
| **Travel Sky Blue** | `brand-sky` | `#0284C7` | Secondary accents, route tags, subtle gradient blends. |
| **Surface Light** | `surface-light` | `#F8FAFC` | Alternating section backgrounds for clean visual breathing room. |
| **Surface White** | `surface-white` | `#FFFFFF` | Card backgrounds, navbar background (ensures the yellow-and-black logo pops clearly). |
| **Text Primary** | `ink-primary` | `#0F172A` | Body copy and dark headings (`Slate-900`). |
| **Text Muted** | `ink-muted` | `#475569` | Subtitles, descriptions, captions (`Slate-600`). |

### Logo Integration Rule (`vanthaikaraoketour_LOGO_main-300x82.png`)
* **Important:** Because the logo has a faint white van illustration on the left and bright yellow text (`VANTHAI`) with dark (`#1E1E1E`) text (`Karaoke Tour`), **place the logo on a crisp White (`#FFFFFF`) or ultra-light (`#F8FAFC`) Navbar background**, or inside a clean white pill badge if overlaid on dark photos. Do not place it directly on dark navy without a light container, or the faint white van silhouette will clash.

---

## 2. Typography & Hierarchy

To match the bold, approachable Thai-English aesthetic in the reference banner while keeping mobile text effortless to scan:

* **Thai & English Display Font:** `Prompt` (Weights: `600 SemiBold`, `700 Bold`, `800 ExtraBold`) — Modern, rounded geometric Thai strokes that mirror the banner's headline energy while staying sharp on mobile screens.
* **Body & UI Font:** `IBM Plex Sans Thai` + `Inter` (Weights: `400 Regular`, `500 Medium`, `600 SemiBold`) — High legibility for pricing tables, route itineraries, and FAQs.

### Responsive Type Scale (Mobile-First)
* **Hero H1:** `text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight`
* **Section H2:** `text-xl sm:text-3xl font-bold leading-snug`
* **Card Title H3:** `text-lg sm:text-xl font-bold`
* **Body Text:** `text-base (16px) leading-relaxed` (Prevents auto-zoom on iOS inputs and ensures comfortable reading).

---

## 3. Mobile-First Layout & Screen Architecture

Over **80% of van rental customers in Thailand** browse on smartphones and want to **call or chat immediately** via Line or WhatsApp. Every component must follow these mobile-first rules:

### A. Sticky Top Navigation (`Navbar.astro`)
* **Height:** `64px` (`h-16`) on mobile, `76px` on desktop.
* **Background:** `bg-white/95 backdrop-blur-md border-b border-slate-200` (Keeps the logo sharp and clean).
* **Mobile Layout:**
  * **Left:** Logo (`max-h-10 w-auto`).
  * **Right:** Compact Language Switcher pill (`TH | EN`) + Hamburger Menu button (`44x44px` minimum touch target).
* **Desktop Layout:** Logo left, 4–5 clean section links center, Language Switcher + solid Navy/Yellow `จองรถด่วน / Book Now` button right.

### B. Hero Section (`HeroSection.astro`) — Adapting the Reference Banner
* **Why not just use a static text-in-image banner?** Text baked into a wide `16:9` banner shrinks on mobile screens and cannot be read by Google SEO. Instead, **separate the visual photography from live HTML text**:
  * **Mobile (`< 768px`):**
    1. Top visual container (`aspect-[16/10]`): High-res cutout/photo of the white Toyota Commuter VIP van against bright Thailand scenery (temples, beaches, mountains) with a deep navy bottom gradient (`from-[#0A2463] via-[#0A2463]/70 to-transparent`).
    2. Live HTML Text Block directly below/overlapping:
       * Yellow pill badge: `เหมา-เช่ารถตู้พร้อมคนขับ ทั่วไทย`
       * Crisp white/yellow H1 headline.
       * Full-width stacked CTA buttons (`min-h-[48px]`):
         * Primary CTA: `bg-[#FFE600] text-[#0A2463] font-bold` (`แชทจองรถ / เช็ควันว่าง`)
         * Secondary CTA: `bg-white/15 border border-white/40 text-white` (`โทร 083-776-3995`)
    3. **6-Icon Service Strip (from bottom of reference banner):** Rendered as a clean **3 columns × 2 rows grid on mobile** and **6 columns × 1 row bar on desktop** inside a `#0A2463` container with `#FFE600` bottom border:
       * `รับ-ส่งสนามบิน (Airport)`
       * `ทะเล / เกาะ (Beach & Island)`
       * `วัด / สถานที่ท่องเที่ยว (Temples & Attractions)`
       * `ธรรมชาติ (Nature)`
       * `เดินทางเป็นหมู่คณะ (Group Travel)`
       * `บริการตลอด 24 ชม. (24/7 Service)`

### C. Touch-Friendly Interactive Components
1. **Horizontal Swipe Cards on Mobile (`PopularRoutes.astro` & `GallerySection.astro`):**
   * On mobile (`< 640px`), allow smooth horizontal snap-scrolling (`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4`) or clean 1-column stacked cards with large `16:9` destination thumbnails so users don't scroll endlessly.
2. **Karaoke & VIP Interior Showcase (`VehicleShowcase.astro`):**
   * Interactive pill tabs (`ห้องโดยสาร 14 ที่นั่ง` | `ชุดคาราโอเกะ` | `พื้นที่เก็บกระเป๋า`) with `min-h-[44px]` touch targets.
   * Highlight the karaoke feature with a dark navy card accented by electric yellow audio/mic icons (`#FFE600`) to evoke the fun evening/road-trip karaoke vibe.
3. **Sticky Bottom Mobile Action Bar (`FloatingContact.astro`):**
   * **Mobile (`md:hidden`):** Fixed bottom bar (`fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-3 py-2`) featuring 3 equal-width thumb-friendly buttons:
     * **โทร (Call):** Navy button (`#0A2463`)
     * **Line:** Line Green (`#06C755`)
     * **WhatsApp:** WhatsApp Green (`#25D366`)
   * **Desktop (`hidden md:flex`):** Floating vertical pill stack on the bottom-right corner (`bottom-6 right-6`) including WeChat QR trigger and PayPal badge info.
   * **Important Padding Rule:** Add `pb-20 md:pb-0` to `<body>` or `<Footer>` so the mobile sticky bar never covers footer links or copyright text.

---

## 4. UI Component Styling Standards

* **Cards:** `bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow overflow-hidden`
* **Primary Buttons (High Conversion):**
  `inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFE600] hover:bg-[#EAB308] text-[#0A2463] font-bold px-6 py-3.5 text-base shadow-sm transition-all active:scale-[0.98]`
* **Secondary Buttons (Trust / Navy):**
  `inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A2463] hover:bg-[#06163D] text-white font-semibold px-6 py-3.5 text-base transition-all active:scale-[0.98]`
* **Trust Badges (PayPal & 24/7):**
  Display a clean trust strip in the Booking & Footer sections showing `PayPal Verified / Accepted`, `24/7 Service`, and `VIP 14-Seater`.

---

## 5. Cursor Implementation Prompt

> Save this file as `design.md` alongside `SPEC.md` in your Astro root directory, and run this instruction in Cursor:

```
Apply the visual design system, brand color palette, typography, and mobile-first layout rules from @design.md to the website structure in @SPEC.md.

Key UI Implementation Tasks:
1. Configure Tailwind CSS with the exact brand tokens (`brand-navy: #0A2463`, `brand-yellow: #FFE600`, `brand-sky: #0284C7`) and load Google Fonts `Prompt` and `IBM Plex Sans Thai`.
2. Ensure `Navbar.astro` uses a crisp white background so `vanthaikaraoketour_LOGO_main-300x82.png` has maximum contrast and readability.
3. Build `HeroSection.astro` inspired by the promotional banner: use live SEO-friendly HTML headlines, the white Toyota VIP van visual, a yellow CTA button, and the 6-icon service bar (`Airport`, `Beach & Island`, `Temples & Attractions`, `Nature`, `Group Travel`, `24/7 Service`) formatted as a 3x2 grid on mobile and 6x1 bar on desktop.
4. Build `FloatingContact.astro` as a thumb-friendly fixed bottom bar on mobile (`Call`, `Line`, `WhatsApp`) and a floating corner widget on desktop, adding bottom padding to the footer so no content is obscured.
```