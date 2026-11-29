# PT NAKAN Agriteknologi Nusantara - Design System & Decisions

## Design Read
Reading this as: B2B & smallholder industrial agritech landing page for Indonesian catfish aquaculture and cattle farmers, in a high-precision ecological-telemetry visual language, dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.

## Brand & Identity Direction (Source: Stitch Project `12985800284277543139`)
- **Theme Mode:** Light mode (`#F4FAFF` / `#FFFFFF`), engineered for high legibility under direct outdoor field sunlight at fish ponds and open cattle pastures.
- **Core Palette (2 Core + 1 Accent + Neutrals):**
  - Primary Technical Blue: `#005E96` (container `#0277BD`, tint `#E3F0F8` / `#CFE5FF`) for water sensor telemetry, LoRa/ESP32 connectivity, and aquaculture modules.
  - Secondary Agricultural Green: `#1B6D24` (hover `#14521B`, tint `#DCF8D9` / `#A3F69C`) for primary operational CTAs, pasture viability, and nominal status indicators.
  - Neutral Surfaces & Ink: `#FFFFFF` (`surface-container-lowest`), `#F4FAFF` (`surface`), `#E9F6FD` (`surface-container-low`), `#111D23` (`on-surface`), `#404751` (`on-surface-variant`), `#5B646E` (accessible control borders).
- **Typography:**
  - Display & Headlines: `Manrope` (600, 700) for structural clarity and numeric metric readouts.
  - Body, Controls & Telemetry Labels: `Hanken Grotesk` (400, 500, 600, 700) for dense legibility across pH, temperature, dissolved oxygen, and livestock collar identifiers.
- **Layout & Spacing:**
  - Centered `1200px` max-width shell with `2rem` desktop horizontal margin (`1.25rem` mobile), 8pt spacing cadence, and multi-stage responsive reflow across mobile, tablet, and desktop.

## Decision Log (R-31 & Purpose-Gate Reasons)
- **Light Theme Only (R-21):** Fixed light theme matches the Stitch brand specification for outdoor sunlight readability in aquaculture ponds and open cattle fields.
- **Palette Choice (R-01, R-29):** Technical blue (`#005E96`) separates water/hardware telemetry from agricultural green (`#1B6D24`) primary operational actions; subtle soft radial tints in Hero and CTA banner establish depth behind foreground cards without full-page gradients.
- **Typography Choice (R-06):** `Manrope` gives geometric weight to sensor figures (`28.4°C`, `7.2 pH`, `5.5 mg/L`), while `Hanken Grotesk` keeps compact Indonesian field labels readable at 12px to 18px; section category pills use bounded tracking (`0.06em`) from the Stitch spec.
- **Section Rhythm & Cards (R-05, R-14):** Matches `RHYTHM 2` and Stitch composition: asymmetric 7/5 Hero with live interactive telemetry preview, 3-column value cards differentiated by domain color tokens and footer capability tags, 2-column product comparison (`NAKAN Akua` vs `NAKAN Ternak`) with embedded 3-metric hardware spec matrices, 4-step implementation sequence (`01` to `04`), 6/6 Vision quote + stacked Mission list, and full-width green consultation banner.
- **Border Radius Hierarchy (R-11):** `8px` (`0.5rem`) on header actions and compact tags, `12px` (`0.75rem`) on buttons and inputs, `16px` to `24px` (`1rem` to `1.5rem`) on telemetry modules and feature enclosures, `9999px` reserved strictly for status pills.
- **Elevation / Shadows (R-12):** Flat bordered/tinted surfaces for section containers; Level-1 subtle elevation on interactive cards; Level-2 elevation reserved for the foreground Hero telemetry card, sticky navbar on scroll, and CTA banner.
- **Directional Button Icons (R-08):** Right arrow icons (`arrow_forward` / `east`) appear only on navigation-forward product discovery CTAs (`Jelajahi Solusi`, `Pelajari NAKAN Akua`, `Pelajari NAKAN Ternak`) to signal downward/detail progression; consultation and secondary buttons have no arrows.
- **Domain SVG Icons (R-04, R-22):** Custom inline SVGs depict specific hardware/agritech concepts (thermometer, pH drop, water waves, GPS geofence polygon map, telemetry chart, calibration sliders, field support, ESP32/bolt) with zero external icon-font blocking or decorative emoji.
- **Motion Dial `MOTION 1` (R-19):** Crisp hover/active/focus transitions (`180ms`) only, wrapped with `prefers-reduced-motion: reduce` support; endless pulsing dot removed per owner confirmation.

## Full-Stack JavaScript Architecture
- **Framework & Runtime:** Next.js App Router (100% JavaScript `.js` / `.jsx`, zero TypeScript) running on the default Node.js runtime (`Fluid Compute` compatible, no `edge` runtime).
- **Server & Client Component Split (`react-best-practices`):**
  - `src/app/page.js` and `src/components/Icons.jsx` render as Server Components so all static Stitch sections ship as HTML with minimal client serialization.
  - `src/app/layout.js` hoists `Manrope` and `Hanken_Grotesk` via `next/font/google` at module scope (`server-hoist-static-io`).
  - Client islands (`SiteHeader.jsx`, `TelemetryWidget.jsx`, `DialogTriggerButton.jsx`, `InteractiveDialogs.jsx`) isolate interactive state, use `useTransition` for pond telemetry fetches, hoist static SVG markup (`TERRAIN_MAP_SVG`), cache live pond responses in a `Map`, and avoid barrel files.
- **Backend API Route Handlers (`vercel-functions` & `custom-metrics`):**
  - `GET /api/telemetry` (`src/app/api/telemetry/route.js`): Returns real-time/simulated pond & livestock telemetry snapshots (`B3`, `A1`, `C2`, `D4`) and emits `telemetry.queried` + `telemetry.duration_ms` via `metric()` from `@vercel/functions`.
  - `POST /api/consultations` (`src/app/api/consultations/route.js`): Validates consultation requests, generates reference codes, and emits `consultations.submitted` + `consultations.duration_ms`.
  - `POST /api/portal/verify` (`src/app/api/portal/verify/route.js`): Verifies partner device IDs (`NKN-SMG-014`, `NKN-B3-DEMO`) and emits `portal.verified` + `portal.duration_ms`.

## Owner-Confirmed Overrides & Clarifications (R-23 & R-37)
- **R-23 (Logo Asset):** Stitch's hosted logo URL returned an HTML error page (rendered as a grey `img` placeholder in Stitch); owner selected honest typographic brand mark `NAKAN` in `Manrope`.
- **R-17 / R-36 (Hero Statistics):** Owner confirmed keeping the Stitch hero metrics (`50+ Kolam Lele Terpasang`, `99.4% Uptime Sensor LoRa`, `s.d 22% Penghematan Pakan`) as owner-supplied content (R-37 override).
- **R-09 (Eyebrow Badges):** Owner confirmed keeping the Stitch eyebrow pill badges above section headings for 1:1 visual fidelity with the Stitch design (R-37 override).
- **R-02 & R-19 (Punctuation & Endless Pulse):** Owner chose to apply `R-02` (all em/en dashes replaced with standard punctuation/words) and `R-19` (endless `animate-ping` dot stopped).
- **R-24, R-26 & R-27 (Interactive Completeness & Data States):** Owner confirmed making every Stitch control functional via native `<dialog>` modals (Consultation form with validation, Solution Catalog preview/summary, Partner Portal login demo, Privacy Policy & Terms) plus mobile navigation drawer and interactive Pond Telemetry states (`Aktif`, `Memuat`, `Kosong`, `Gangguan`) in the Hero widget.
