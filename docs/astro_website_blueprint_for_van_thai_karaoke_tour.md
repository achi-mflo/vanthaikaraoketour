# Project Specification: Van Thai Karaoke Tour (`vanthaikaraoketour.com`)

**Tech Stack Target:** Astro (SSG / Hybrid), Tailwind CSS, TypeScript, Astro i18n (TH / EN)
**Purpose:** Redesign and rebuild the official website for **Van Thai Karaoke Tour**, a private VIP 14-seater van rental service with a driver and onboard karaoke system serving both Thai locals and international tourists across Thailand.

---

## 1. Project Overview & Core Value Propositions

### Business Profile
- **Brand Name:** Van Thai Karaoke Tour
- **Domain:** `vanthaikaraoketour.com`
- **Primary Service:** Private VIP 14-Seater Van Charter with Professional Driver & Onboard Karaoke.
- **Target Audience:**
  1. **Thai Locals:** Families, friend groups, corporate outings, weekend road trips (e.g., Khao Yai, Pattaya, nationwide).
  2. **International Tourists:** Small tour groups, families, expats (English, Japanese, Chinese speakers) looking for customizable day trips (Damnoen Saduak Floating Market, Maeklong Railway Market, Pattaya, Khao Yai) and airport/intercity transfers.
- **Contact & Payment Channels:**
  - **Phone:** `083-776-3995` (`+66 83-776-3995`)
  - **Messaging Apps:** Line, WhatsApp, WeChat
  - **Payment Support:** Bank Transfer (TH), Cash, **PayPal** (major trust signal for international tourists).

### 4 Core Selling Points (USP)
1. **VIP 14-Seater Comfort:** Spacious reclining seats, cold air-conditioning, and generous luggage capacity for day trips or multi-day nationwide tours.
2. **Onboard Karaoke & Entertainment:** High-quality sound system, microphones, and display screen to turn long drives into fun group experiences.
3. **Experienced & Friendly Drivers:** Punctual, route-savvy drivers who prioritize safety and offer flexible stops for dining and sightseeing.
4. **Seamless Booking & International Payment:** Instant chat support via Phone, Line, WhatsApp, and WeChat, with convenient PayPal payment support.

---

## 2. Astro Architecture & Directory Structure

Instruct Cursor to scaffold the Astro project using Astro's built-in i18n routing (`/th/` or root `/` for Thai, and `/en/` for English) and Content Collections for routes/packages.

```text
src/
├── components/
│   ├── common/
│   │   ├── Navbar.astro          # Sticky header with language switcher (TH/EN) & quick CTA
│   │   ├── Footer.astro          # Contact info, payment badges (PayPal), quick links
│   │   └── FloatingContact.astro # Sticky mobile/desktop buttons (Call, Line, WhatsApp, WeChat)
│   ├── home/
│   │   ├── HeroSection.astro     # H1, subheadline, primary CTAs, hero visual
│   │   ├── ValueProps.astro      # 4-column USP grid
│   │   ├── VehicleShowcase.astro # Van interior, 14-seat layout, karaoke system specs
│   │   ├── PopularRoutes.astro   # Featured route cards (Khao Yai, Pattaya, Floating Market)
│   │   ├── GallerySection.astro  # Real trip photos & customer social proof
│   │   ├── FaqSection.astro      # Accordion FAQ + JSON-LD FAQPage Schema
│   │   └── BookingCta.astro      # Inquiry form / direct chat triggers
│   └── seo/
│       └── BaseHead.astro        # Meta tags, OpenGraph, hreflang, LocalBusiness JSON-LD
├── content/
│   ├── config.ts                 # Astro Content Collection schema for routes
│   └── routes/
│       ├── th/
│       │   ├── khao-yai.md
│       │   ├── pattaya.md
│       │   └── damnoen-saduak-maeklong.md
│       └── en/
│           ├── khao-yai.md
│           ├── pattaya.md
│           └── damnoen-saduak-maeklong.md
├── i18n/
│   ├── ui.ts                     # UI dictionary strings for TH and EN
│   └── utils.ts                  # Language helper functions
├── layouts/
│   └── MainLayout.astro          # Master layout wrapping BaseHead, Navbar, FloatingContact, Footer
└── pages/
    ├── index.astro               # Thai Homepage (Default)
    ├── routes/
    │   └── [slug].astro          # Dynamic Thai route pages
    └── en/
        ├── index.astro           # English Homepage
        └── routes/
            └── [slug].astro      # Dynamic English route pages
```

---

## 3. Page Wireframe & Section Specifications (Homepage)

### Section 1: Top Navigation (`Navbar.astro`)
- **Left:** Brand Logo (`Van Thai Karaoke Tour`)
- **Center Links:**
  - TH: `หน้าแรก` | `รถตู้ VIP & คาราโอเกะ` | `เส้นทางยอดนิยม` | `แกลเลอรี` | `คำถามที่พบบ่อย`
  - EN: `Home` | `VIP Van & Karaoke` | `Popular Routes` | `Gallery` | `FAQ`
- **Right:** Language Toggle (`TH` / `EN`) + Primary Button (`จองรถด่วน` / `Book Now`).

### Section 2: Hero Section (`HeroSection.astro`)
- **Layout:** Full-width banner or split 60/40 layout with dark gradient overlay over a high-resolution photo of the VIP van interior / happy group travelers.
- **Thai Copy:**
  - **Badge:** `บริการเช่ารถตู้ VIP พร้อมคนขับทั่วไทย`
  - **H1:** `เช่ารถตู้ VIP 14 ที่นั่ง พร้อมคนขับ เที่ยวทั่วไทย สนุกทุกเส้นทางกับคาราโอเกะในรถ`
  - **Subheadline:** `เดินทางเป็นกลุ่ม ครอบครัว หรือทริปบริษัท สะดวก ปลอดภัย ไม่เหนื่อยขับ พร้อมระบบเสียงและความบันเทิงตลอดทาง รองรับทั้งลูกค้าชาวไทยและนักท่องเที่ยวต่างชาติ`
  - **Primary CTA:** `เช็ควันว่าง / จองผ่าน Line & โทร`
  - **Secondary CTA:** `ดูเส้นทางยอดนิยม`
- **English Copy:**
  - **Badge:** `Private Van Charter Nationwide in Thailand`
  - **H1:** `Private VIP 14-Seater Van Rental with Driver in Thailand – Karaoke & Comfort All the Way`
  - **Subheadline:** `Stress-free group transfers and custom day trips across Khao Yai, Pattaya, floating markets, and nationwide—with easy booking and PayPal support.`
  - **Primary CTA:** `Book via WhatsApp / Chat`
  - **Secondary CTA:** `Explore Popular Routes`

### Section 3: Value Proposition Strip (`ValueProps.astro`)
- **Layout:** 4-column card grid overlapping or directly below Hero.
- **Items (TH / EN):**
  1. **รถตู้ VIP 14 ที่นั่ง กว้างสบาย** / **Spacious VIP 14-Seater Van:** เบาะนั่งปรับเอนสบาย แอร์เย็นฉ่ำ พื้นที่วางสัมภาระครบครัน / Reclining seats, strong A/C, and ample luggage room.
  2. **คาราโอเกะ & ระบบเสียงในรถ** / **Onboard Karaoke System:** สนุกตลอดการเดินทาง ร้องเพลงสร้างสีสันได้ทั้งทริป / Sing your favorite songs and enjoy entertainment on the road.
  3. **คนขับมืออาชีพ รู้เส้นทาง** / **Professional Local Driver:** ขับขี่ปลอดภัย ตรงต่อเวลา ยืดหยุ่นตามแผนเที่ยวของคุณ / Safe, punctual, and flexible stops tailored to your itinerary.
  4. **จองง่าย รองรับ PayPal** / **Easy Booking & PayPal:** ติดต่อได้ทั้งโทร, Line, WhatsApp, WeChat และชำระผ่าน PayPal / Instant support via WhatsApp, WeChat, Line & PayPal accepted.

### Section 4: Vehicle & Karaoke Showcase (`VehicleShowcase.astro`)
- **Layout:** 2-column feature showcase with an interactive image gallery/tabs (`ภายในห้องโดยสาร`, `ชุดคาราโอเกะ`, `พื้นที่เก็บสัมภาระ`).
- **Thai Copy:**
  - **Heading:** `เดินทางสบายเหมือนอยู่บ้าน สนุกเหมือนอยู่ปาร์ตี้ส่วนตัว`
  - **Body:** `รถตู้ VIP 14 ที่นั่งของเราได้รับการดูแลความสะอาดและตรวจเช็กสภาพก่อนออกเดินทางทุกครั้ง จัดวางที่นั่งโปร่งสบาย เหมาะสำหรับกลุ่มเพื่อน ครอบครัว และคณะทัวร์ขนาดเล็ก มาพร้อมชุดคาราโอเกะและเครื่องเสียงคุณภาพดี ให้ทุกชั่วโมงบนท้องถนนเต็มไปด้วยรอยยิ้ม`
  - **Spec List:** `14 ที่นั่ง VIP` | `ระบบคาราโอเกะ + ไมโครโฟน` | `แอร์เย็นรอบคัน` | `จุดชาร์จไฟในรถ` | `พื้นที่วางกระเป๋าเดินทาง`
- **English Copy:**
  - **Heading:** `Travel in VIP Comfort with Private In-Van Entertainment`
  - **Body:** `Our 14-seater VIP van is thoroughly cleaned and inspected before every trip. Designed for families, friend groups, and small private tours, it features comfortable seating, generous luggage space, and a built-in karaoke sound system to make your journey memorable.`
  - **Spec List:** `14 VIP Seats` | `Karaoke & Microphones` | `Full-Cabin A/C` | `Charging Ports` | `Luggage Capacity`

### Section 5: Popular Routes & Packages (`PopularRoutes.astro`)
- **Layout:** 3-column card grid (pulled dynamically from Astro Content Collections `src/content/routes/`), plus a custom trip banner below.
- **Featured Cards:**
  1. **เขาใหญ่ (Khao Yai):**
     - TH: `เช่ารถตู้เที่ยวเขาใหญ่ 1-3 วัน` — ตะลุยคาเฟ่ อุทยานแห่งชาติเขาใหญ่ ไร่องุ่น และจุดชมวิว
     - EN: `Khao Yai Private Van Tour (1–3 Days)` — Explore scenic cafes, Khao Yai National Park, vineyards, and viewpoints.
  2. **พัทยา - ชลบุรี (Pattaya):**
     - TH: `เช่ารถตู้ไปพัทยา ไป-กลับ หรือค้างคืน` — เที่ยวหาดพัทยา เกาะล้าน คาเฟ่ริมทะเล สวนน้ำ
     - EN: `Pattaya Private Van Charter from Bangkok` — Beach clubs, Koh Larn pier transfers, waterparks, and seafood dining.
  3. **ตลาดน้ำดำเนินสะดวก & ตลาดร่มหุบ (Damnoen Saduak & Maeklong):**
     - TH: `วันเดย์ทริป ตลาดน้ำดำเนินสะดวก - ตลาดร่มหุบ` — เส้นทางยอดฮิตสำหรับนักท่องเที่ยวและครอบครัว
     - EN: `Damnoen Saduak Floating Market & Maeklong Railway Tour` — Top-rated cultural day trip with flexible pickup.
- **Custom Trip Banner:**
  - TH: `ต้องการเดินทางไปจังหวัดอื่นทั่วไทย? ออกแบบเส้นทางเองได้ตามใจคุณ ทั้งไป-กลับและค้างคืน`
  - EN: `Planning a custom route anywhere in Thailand? Tell us your itinerary for a fast, transparent quote.`

### Section 6: Gallery & Social Proof (`GallerySection.astro`)
- **Layout:** Masonry or 6-photo responsive grid showing real van exterior/interior photos, group trips, and scenic destinations, paired with 3 customer testimonial cards (Thai family trip, Corporate outing, International PayPal tourist review).

### Section 7: FAQ Section (`FaqSection.astro`)
- **Implementation Note:** Render as accessible `<details>/<summary>` accordions AND inject matching `FAQPage` JSON-LD structured data in `<head>`.
- **Q&A Pairs (TH):**
  1. **Q:** เช่ารถตู้พร้อมคนขับ ราคารวมอะไรบ้าง?
     **A:** ค่าบริการเช่ารถตู้รวมค่าคนขับมืออาชีพแล้ว ส่วนค่าน้ำมัน ค่าทางด่วน ค่าจอดรถ และค่าที่พักคนขับ (กรณีค้างคืนต่างจังหวัด) จะแจ้งรายละเอียดชัดเจนตามแพ็กเกจหรือเส้นทางที่ตกลงกันก่อนเดินทาง
  2. **Q:** รองรับการเดินทางไปต่างจังหวัดไกลๆ หรือค้างคืนหลายวันไหม?
     **A:** รองรับการเดินทางทั่วประเทศไทย ทั้งแบบเหมาวันเดียว (ไปเช้า-เย็นกลับ) และทริปค้างคืนหลายวัน สามารถส่งแผนการเดินทางให้ทีมงานช่วยคำนวณราคาได้ทันที
  3. **Q:** จองรถและชำระเงินอย่างไร?
     **A:** สามารถติดต่อสอบถามวันว่างผ่านเบอร์โทร `083-776-3995`, Line, WhatsApp หรือ WeChat เมื่อตกลงรายละเอียดเรียบร้อย สามารถโอนเงินมัดจำเพื่อล็อกคิวรถ หรือชำระผ่าน PayPal สำหรับลูกค้าต่างชาติ
- **Q&A Pairs (EN):**
  1. **Q:** What is included in the private van rental price?
     **A:** Our base charter rate includes the 14-seater VIP van with onboard karaoke and a professional driver. Fuel, highway tolls, parking fees, and overnight driver accommodation (if applicable) are clearly itemized in your quote before booking.
  2. **Q:** Can we customize our itinerary or book multi-day trips across Thailand?
     **A:** Yes! We offer both single-day charters and multi-day trips nationwide. Share your preferred destinations and pickup location, and we will tailor the schedule for your group.
  3. **Q:** How do international travelers book and pay?
     **A:** Message us directly via WhatsApp, WeChat, or phone (`+66 83-776-3995`) to confirm availability. Once confirmed, you can easily pay via **PayPal** or local bank transfer.

### Section 8: Booking CTA & Floating Contact (`BookingCta.astro` & `FloatingContact.astro`)
- **Direct Channels to Highlight:**
  - **Phone:** `083-776-3995` (`tel:+66837763995`)
  - **Line:** `@vanthaikaraoketour` (or placeholder link `https://line.me/ti/p/...` configurable in `src/config/site.ts`)
  - **WhatsApp:** `https://wa.me/66837763995`
  - **WeChat:** ID display + QR modal trigger
  - **Payment Badge:** `PayPal Accepted`

---

## 4. SEO Strategy, Keywords & Technical Implementation

### Keyword Matrix

| Category | Thai Keywords (Primary & Secondary) | English Keywords (Primary & Secondary) | Target Page |
| :--- | :--- | :--- | :--- |
| **Core Service** | เช่ารถตู้พร้อมคนขับ, เช่ารถตู้ VIP 14 ที่นั่ง, รถตู้เช่าเที่ยวทั่วไทย, เช่ารถตู้คาราโอเกะ | private van rental Thailand with driver, VIP 14 seater van Thailand, karaoke van tour Thailand | Homepage (`/`, `/en/`) |
| **Khao Yai Route** | เช่ารถตู้ไปเขาใหญ่, เหมารถตู้เที่ยวเขาใหญ่, เช่ารถตู้พร้อมคนขับ เขาใหญ่ | Khao Yai private van charter, Bangkok to Khao Yai van with driver | `/routes/khao-yai` |
| **Pattaya Route** | เช่ารถตู้ไปพัทยา, เหมารถตู้พัทยา ไปกลับ, รถตู้เช่าพร้อมคนขับ พัทยา | Pattaya van with driver from Bangkok, private van charter Pattaya | `/routes/pattaya` |
| **Floating Market** | เช่ารถตู้ไปดำเนินสะดวก ตลาดร่มหุบ, เหมารถตู้เที่ยวตลาดน้ำ | Damnoen Saduak Maeklong van tour, private floating market tour Bangkok | `/routes/damnoen-saduak-maeklong` |
| **Trust & Booking** | ราคาเช่ารถตู้พร้อมคนขับ ต่อวัน, เช่ารถตู้ VIP จ่าย PayPal, เบอร์รถตู้เช่าพร้อมคนขับ | Thailand van charter price per day, book van with driver Thailand PayPal | Homepage FAQ & Booking |

### Meta Tags & Technical SEO Checklist for Astro
1. **Title & Meta Description Templates:**
   - **TH Home Title:** `เช่ารถตู้ VIP 14 ที่นั่ง พร้อมคนขับ เที่ยวทั่วไทย มีคาราโอเกะ | Van Thai Karaoke Tour`
   - **TH Home Desc:** `บริการเช่ารถตู้ VIP 14 ที่นั่งพร้อมคนขับ เที่ยวทั่วไทย เขาใหญ่ พัทยา ดำเนินสะดวก พร้อมคาราโอเกะในรถ เดินทางสะดวก ปลอดภัย จองง่าย โทร 083-776-3995`
   - **EN Home Title:** `Private VIP 14-Seater Van Rental with Driver in Thailand | Van Thai Karaoke Tour`
   - **EN Home Desc:** `Book a private 14-seater VIP van with driver and onboard karaoke in Thailand. Custom tours to Khao Yai, Pattaya, and floating markets. WhatsApp & PayPal accepted.`
2. **International SEO (`hreflang`):**
   - Implement `<link rel="alternate" hreflang="th" href="https://vanthaikaraoketour.com/" />`
   - Implement `<link rel="alternate" hreflang="en" href="https://vanthaikaraoketour.com/en/" />`
   - Implement `<link rel="alternate" hreflang="x-default" href="https://vanthaikaraoketour.com/" />`
3. **Structured Data (JSON-LD in `BaseHead.astro`):**
   - Add `LocalBusiness` / `TravelAgency` schema with `name`, `url`, `telephone` (`+66837763995`), `areaServed` (`Thailand`), and `paymentAccepted` (`Cash, Bank Transfer, PayPal`).
4. **Performance & Core Web Vitals:**
   - Use Astro's `<Image />` component (`astro:assets`) for automatic WebP/AVIF conversion and lazy loading.
   - Zero unnecessary client-side JS frameworks; use pure Astro components and minimal vanilla JS for mobile menu, gallery lightbox, and QR modal.

---

## 5. Prompt Instruction for Cursor

> **How to use this file in Cursor:**
> Save this file as `SPEC.md` in your project root, open Cursor Composer (`Cmd+I` / `Ctrl+I`), and paste the prompt below:

```text
Read @SPEC.md thoroughly and scaffold a complete, production-ready Astro website with Tailwind CSS and TypeScript for `vanthaikaraoketour.com`.

Requirements:
1. Set up clean Astro i18n routing for Thai (default `/`) and English (`/en/`) using the exact copy, headings, and SEO metadata defined in @SPEC.md.
2. Create a centralized config file `src/config/site.ts` for contact details (`083-776-3995`, Line, WhatsApp, WeChat, PayPal badge) so they can be updated easily in one place.
3. Build all homepage sections (`HeroSection`, `ValueProps`, `VehicleShowcase`, `PopularRoutes`, `GallerySection`, `FaqSection`, `BookingCta`) plus a sticky mobile-friendly `FloatingContact` bar.
4. Set up Astro Content Collections (`src/content/routes/`) with dynamic `[slug].astro` pages for both Thai and English routes (`khao-yai`, `pattaya`, `damnoen-saduak-maeklong`).
5. Include `BaseHead.astro` with canonical URLs, `hreflang` tags, OpenGraph tags, and JSON-LD Schema (`TravelAgency` and `FAQPage`).
6. Design with a modern, trustworthy, high-contrast travel & VIP transport aesthetic (deep navy/slate primary, warm gold/amber accents, crisp typography using Google Fonts `Prompt` or `IBM Plex Sans Thai` + `Plus Jakarta Sans`).
```