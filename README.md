# VektorEPC Technologies — AI-Powered EPC Engineering Intelligence Platform

A complete, modern, responsive corporate website built in the **Clean Industrial Corporate** style (inspired by the best elements of **Vanik Global** and **PipeTech AI**).

---

## 1. Project Overview & Commercial Integrity

- **Brand Identity:** **VektorEPC Technologies Inc.**
- **Product:** **VektorEPC Platform** (AI-Powered EPC Engineering Intelligence & Automation Platform)
- **Positioning:** Converts P&ID and PFD engineering drawings into structured engineering data, connected knowledge graphs, and essential EPC deliverables through intelligent automation.
- **Strict Compliance:** In accordance with commercial integrity standards, this website **contains NO fake customer logos, fabricated testimonials, staged awards, or false experience numbers**. Trust is established through deep engineering explanations, interactive P&ID perception diagrams, ISA-5.1 standards compliance, and verifiable demo datasets clearly labeled as *Illustrative Demo Data*.

---

## 2. Design System: Clean Industrial Corporate

### Palette
- **Primary Navy:** `#142B45`
- **Dark Navy:** `#101B28`
- **Professional Blue:** `#28639A`
- **Light Blue:** `#EAF2F8`
- **White:** `#FFFFFF`
- **Light Grey:** `#F4F6F8`
- **Subtle Orange:** `#D98A32`

### Typography & Structure
- **Typography:** `Inter` & `Manrope` with monospace `JetBrains Mono` for engineering tags (`PT-10101`, `8"-P-1102-CS150`).
- **Layout:** Clean white and light grey backgrounds with rich navy sections for the hero, callout banners, and footer.
- **Cards & Shadows:** Subtle corporate card borders (`#D7E0E8`) with smooth hover elevations.
- **Visual Centerpiece:** Interactive transformation diagram demonstrating a P&ID sheet transforming into an **Instrument Index**, **Line List**, and **Knowledge Graph**.

---

## 3. The Six Complete Pages

1. **Home (`/`)**:
   - **Hero Section:**
     - Headline: *"From Engineering Drawings to Complete EPC Intelligence"*
     - Subheading: *"Transform P&ID and PFD drawings into structured engineering data, connected knowledge graphs and essential EPC deliverables through intelligent automation."*
     - Buttons: *"Explore Our Platform"* & *"Request a Demo"*
     - Visual: Modern industrial refinery with subtle P&ID schematic overlay.
     - Centerpiece: Interactive P&ID Transformation Pipeline.
   - **Section 1: The Engineering Challenge:**
     - Manual extraction from complex P&ID drawings
     - Repetitive engineering documentation
     - Disconnected engineering information
     - Time-consuming cross-sheet verification
     - Difficulties maintaining consistent engineering data
   - **Section 2: Our Solution:**
     - Visual 5-Stage Workflow: `P&ID / PFD Upload` &rarr; `AI Drawing Analysis` &rarr; `Engineering Data Extraction` &rarr; `Knowledge Graph` &rarr; `EPC Deliverables`
   - **Section 3: Key Capabilities:**
     - 6 Cards: Intelligent P&ID Processing, Automated Instrument Recognition, Equipment and Line Identification, Engineering Knowledge Graph, Multi-Sheet Connectivity, Automated EPC Deliverables.
   - **Section 4: Engineering Deliverables:**
     - Interactive Deliverables Dashboard with all 8 core schedules.
   - **Section 5: Industries We Support:**
     - Oil & Gas, Refineries, Petrochemicals, Chemical Processing, Power Generation, Water Treatment.
   - **Section 6: Call to Action:**
     - *"Make Engineering Information More Connected, Accessible and Actionable."*

2. **Product (`/product`)**:
   - **Title:** *"One Platform for Intelligent Engineering Automation"*
   - **10 Complete Technical Sections:**
     1. P&ID and PFD Drawing Processing
     2. Instrument and Equipment Recognition
     3. ISA-5.1 Tag Interpretation
     4. Process Line Identification
     5. Multi-Sheet Connectivity
     6. Upstream and Downstream Flow Tracing
     7. Control Loop and Interlock Identification
     8. Engineering Knowledge Graph
     9. Automated Validation and Quality Checks
     10. Excel and CSV Export
   - **Technical Workflow Illustration:** 5-stage progression from drawings to structured deliverables.
   - **Interactive Product Dashboard Mockup:** Shows uploaded P&ID document, drawing preview with coordinate detection, extracted tags, equipment list, process links, and export controls.

3. **Solutions (`/solutions`)**:
   - **Title:** *"Engineering Deliverables, Generated from Connected Data"*
   - **8 Individual Solution Cards:**
     1. Instrument Index (`INST-IDX`)
     2. Line List (`LINE-LST`)
     3. Equipment List (`EQUIP-LST`)
     4. Skid Information (`SKID-INFO`)
     5. Piping Material Take-Off (`PIPE-MTO`)
     6. DCS/PLC I/O List (`IO-SCHED`)
     7. Control Loop Schedule (`LOOP-SCHED`)
     8. Valve Schedule (`VALVE-SCHED`)
   - **Interactive Deliverables Explorer:** Search, filter, and sample CSV export preview.
   - **Realistic Validation Protocol:** Validation presented as part of the engineering workflow.

4. **Industries (`/industries`)**:
   - **Title:** *"Engineering Intelligence Across Industrial Sectors"*
   - **8 Dedicated Sections with Authentic Industrial Imagery:**
     - Oil & Gas
     - Refineries
     - Petrochemical Plants
     - Chemical Industries
     - Power Plants
     - Water Treatment
     - Pharmaceutical Industries
     - EPC Engineering Consultants
   - Each with: Industry image, introduction, challenges, platform capabilities, and key deliverables.

5. **About Us (`/about`)**:
   - **Title:** *"Building Smarter Engineering Workflows"*
   - **5 Sections:**
     1. Who We Are
     2. Our Vision: *"To make industrial engineering information more connected, intelligent and accessible."*
     3. Our Mission: *"To simplify complex engineering workflows through practical AI-powered automation and structured engineering intelligence."*
     4. What We Are Building
     5. Our Approach to Engineering Automation (Determinism over hallucinations, IP security, transparent validation, standards compliance).

6. **Contact (`/contact`)**:
   - **Title:** *"Let's Discuss Your Engineering Automation Requirements"*
   - **Form Fields:** Name, Company, Business email, Phone number, Industry, Requirement, Message.
   - **Validation:** Live client-side input validation and error handling.
   - **FormSubmit Configuration:** Configurable placeholder email (`contact@vektorepc.com`) with clear notification of service status.

---

## 4. Run & Build Commands

```powershell
# 1. Start local development server
npm run dev

# 2. Build for production (Static distribution)
npm run build

# 3. Preview production build locally
npm run preview
```

---

## 5. Deployment Readiness

- **Vercel:** Configured via `vercel.json` for single-page application routing (`/*` &rarr; `/index.html`).
- **Netlify:** Configured via `public/_redirects` (`/*  /index.html  200`).
- **Static Assets:** Cleanly compiled into `dist/assets/` with minified CSS and JavaScript.
