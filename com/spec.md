# NOVACORA Technology & Products Home Page — Design Specification

**Status:** Draft for design and content review  
**Date:** 2026-11-29  
**Source:** [NOVACORA Official Website Home Page Content & Structure](../NOVACORA.COM%20Official%20Website%20Home%20Page%20Content%20%26%20Structure.pdf)

## Scope Baseline

- **Discovery:** User requirements, the source outline, the existing [Chinese home page](../cc/index.html) and its [styles](../cc/assets/css/styles.css), and the available [image assets](../assets/images/).
- **Scope:** One new, multilingual, technology-and-products landing page under `home/com`, with five navigation destinations and seven content sections.
- **Reference:** The existing home page uses vertically stacked, full-width image blocks, rounded corners, generous spacing and a compact header menu. Reinterpret this block rhythm for a dark, professional technology brand; do not copy the existing light theme or image-only text treatment.
- **Out of scope:** Company profile, mission/vision section, team, individual profiles, careers, news, ecommerce, product ordering, accounts, and a contact form. A company name and address are permitted in the contact footer.
- **Deliverable:** This document specifies the future page; it does not implement the page or supply approved final translations.

## User Scenarios & Testing

### User Story 1 — Understand the technology (Priority: P1)

A prospective customer opens the page on a phone and quickly understands the purpose and benefits of FOPLP + Top-Side Cooling.

**Independent test:** Open the home page at mobile width, read the hero, and follow the technology call to action.

1. **Given** a first-time visitor, **when** the page opens, **then** the brand, technology positioning, and primary action are visible without requiring interaction with a menu.
2. **Given** the hero, **when** the visitor selects “Explore FOPLP+TSC Technology”, **then** the technology section is brought into view with its heading unobscured.

### User Story 2 — Evaluate products and applications (Priority: P1)

A technical buyer compares the product categories and identifies an application relevant to their project.

**Independent test:** Navigate to Products and Applications, then locate the five product categories and four application solutions.

1. **Given** the Products section, **when** the visitor reviews the portfolio, **then** all five categories are presented with concise, distinct descriptions.
2. **Given** the Applications section, **when** the visitor selects or reads a solution, **then** its application range, approach, customizable parameters, and benefits are available.

### User Story 3 — Use a preferred language (Priority: P1)

A visitor changes the page language and can navigate the same content without losing their current context.

**Independent test:** Select each of the five languages from the language control and inspect the same section.

1. **Given** any supported language, **when** it is selected, **then** all visible page text, navigation, controls, image alternatives and contact labels use that language.
2. **Given** a visitor reading a section, **when** the language changes, **then** the corresponding section remains in view and the selected language is indicated.

### User Story 4 — Contact sales (Priority: P2)

A prospective customer finds the contact details and starts an email inquiry.

**Independent test:** Use the hero contact action and the footer email link.

1. **Given** the hero, **when** the visitor selects “Contact Sales”, **then** the contact section is brought into view.
2. **Given** the contact section, **when** the visitor selects the email address, **then** their email application can start a message to `hello@novacora.cc`.

### Edge Cases

- A narrow screen, long translation, browser zoom or large text must not hide actions or cause page-level horizontal scrolling.
- If an image cannot load, its text content, controls and meaningful alternative remain available; the page must not depend on image-embedded text.
- Language changes and in-page navigation must not strand keyboard or screen-reader users or hide headings behind the header.
- If motion is reduced or unavailable, all blocks remain visible and usable without animation.
- Product and performance claims without approved substantiation must not be presented as confirmed specifications.

## Requirements

### Functional Requirements

#### Navigation and page structure

- **REQ-001:** The header must contain the NOVACORA brand, a language selector, and navigation in this order: Home, FOPLP, Products, Applications, Hello. Labels must be localized.
- **REQ-002:** The page must contain, in order: hero, industry challenge and solution, core technology, performance benefits, product portfolio, target applications, and Hello/contact footer.
- **REQ-003:** Home, FOPLP, Products, Applications and Hello must navigate respectively to the hero, core technology, portfolio, applications and contact sections. Links must work on direct visits and after a language change.
- **REQ-004:** On small screens, provide a compact menu with a visible open/close control and an accessible expanded state; selecting a destination closes the menu and reveals that section. On larger screens, the same destinations may appear inline.
- **REQ-005:** Exclude company-profile, mission/vision and team content, navigation and links from this page.

#### Hero and industry challenge

- **REQ-006:** The hero must introduce next-generation 3D vertical power semiconductor packaging and describe FOPLP with integrated top-side cooling as the core technology. Include “Explore FOPLP+TSC Technology” and “Contact Sales” actions, localized in each language.
- **REQ-007:** Explain the thermal, footprint and parasitic challenges of traditional discrete power layouts, then introduce the integrated FOPLP+TSC approach. Briefly connect the challenge to AI/GPU power, UAV drives, fast chargers and wireless/DC conversion.

#### Core technology and performance

- **REQ-008:** Present a readable FOPLP+TSC stack-up explanation covering embedded die integration, copper interconnects and top-side heat spreading. Identify the illustrations as conceptual rather than measured engineering drawings.
- **REQ-009:** Provide an optional concise technical-details block for the source's example 5.00 × 5.25 mm footprint, ABF GX-T31 dielectric, PP S1000-2M prepreg, L2/L4/L7 routing, and 600 V trench field-stop die operating up to 175°C at 15–30 kHz. Treat these as example configuration details, not universal specifications.
- **REQ-010:** Reserve a benefits block for the source's reported 20°C reduction (85°C to 65°C under load), 121% power-density increase, 70–80% PCB-area reduction, 30% manufacturing-cost savings, 50× testing-efficiency increase, and low parasitic inductance. Present figures as comparative, not guaranteed; display comparison conditions and approved evidence alongside them. If conditions or substantiation are unavailable, omit the affected numerical claim until approved rather than inventing them.
- **REQ-011:** Do not imply that switching losses, EMI, or every heat sink are eliminated in all products or applications. Phrase outcomes as design goals or application-dependent benefits unless approved evidence supports a broader claim.

#### Product portfolio

- **REQ-012:** Present five clearly separated portfolio cards: Intelligent Power Modules (IPM); vertical power delivery (VPD) devices; BLDC motor drivers; synchronous rectifiers and DC-DC converters; and GPU voltage regulator modules (VRM). Each card must describe its role and relevant packaging or thermal benefit without inventing model numbers, availability or specifications.
- **REQ-013:** Where SiC/GaN capability or customization is mentioned, distinguish supported or future expansion from a confirmed shipping product; use approved product information before making availability claims.

#### Application solutions

- **REQ-014:** Present four application blocks: AI compute/data-center GPU voltage regulation; UAV motor drives; fast chargers and power adapters; and portable power/wireless DC conversion.
- **REQ-015:** Each application block must provide an application range, an FOPLP+TSC solution approach, customizable parameters and a concise system benefit. Content can be progressively disclosed, but must remain available by keyboard and touch.
- **REQ-016:** Retain the source's 60–240 W range as a charger customization example only if approved. The source's potential 30–40% AI energy reduction must not be published without approved evidence and clearly stated conditions.

#### Contact and languages

- **REQ-017:** The Hello footer must show Novacora Semiconductor Co., Ltd.; the source's Shenzhen headquarters address; `hello@novacora.cc`; and links to `www.novacora.com` and `www.novacora.cc`. The email must be actionable and addresses must be readable as text.
- **REQ-018:** Offer languages in exactly this order: English (`en`), 中文 — Simplified Chinese (`zh-Hans`), 日本語 (`ja`), 한국어 (`ko`), 繁體 — Traditional Chinese (`zh-Hant`). Use these native labels in the selector; English is the default.
- **REQ-019:** Provide complete, professionally reviewed translations for every published language, including headings, body copy, navigation, actions, controls, technical qualifiers, contact labels and meaningful image alternatives. Preserve units and technical meaning; do not publish partial or machine-unreviewed translations as final.
- **REQ-020:** Indicate the selected language, expose the language of displayed content to assistive technology, and keep the current section when changing languages. A manually selected language should persist on subsequent visits on the same device; if preference storage is unavailable, the current visit must still work.

### Visual and Interaction Requirements

- **REQ-021:** Use a dark blue-to-dark purple gradient as the page background, with restrained cyan or cool-blue accents, light text, subtle borders and rounded, dark translucent blocks. The mood is professional, precise and technology-focused rather than playful.
- **REQ-022:** Design mobile first: single-column, vertically stacked blocks with comfortable side gutters, full-width images where appropriate, and text outside images. At wider widths, use two-column image/text compositions or card grids while preserving content order and readable line lengths.
- **REQ-023:** Keep the brand and navigation readily accessible, avoid a header that consumes excessive mobile space, and ensure anchored headings are not obscured. Primary actions must remain identifiable without relying on color alone.
- **REQ-024:** Use legible sans-serif typography with appropriate CJK glyph support. Body text must meet at least 4.5:1 contrast and large text at least 3:1 against its actual background; controls and focus indicators must meet at least 3:1 contrast against adjacent colors.
- **REQ-025:** Interactive controls must be keyboard-operable, visibly focused, named for assistive technology, and have a minimum 44 × 44 CSS-pixel touch target. Follow a logical heading and reading order.
- **REQ-026:** Any scroll reveal must be subtle and optional: content is visible without animation, and reduced-motion preferences disable nonessential movement.
- **REQ-027:** Avoid decorative image crops that remove the key subject; preserve diagram proportions and use concise meaningful alternative text. Decorative images must not create redundant screen-reader announcements.

### Block-by-Block Design and Image Direction

The paths below are relative to the future `home/com` page. Images are illustrative assets, not proof of actual product construction, measured thermography, facilities or locations.

| Order | Block | Content and layout direction | Suggested image |
|---|---|---|---|
| 1 | Header | Compact logo, ordered navigation and language selector; menu collapses on mobile. | `../assets/images/NOVACORA_LOGO_LANDSCAPE.png`, subject to contrast review |
| 2 | Hero | Strong headline, concise technical subheading and two actions; show image above or behind the text only if legibility is retained. | `../assets/images/hero-novacora-semiconductor.jpeg` |
| 3 | Challenge → solution | Two adjacent or stacked panels: conventional thermal constraints followed by integrated cooling. | `../assets/images/industry-challenge-bulky-heatsink.jpeg`; `../assets/images/technology-heatsink-vs-foplp-thermal-comparison.jpeg` |
| 4 | FOPLP + TSC | Large stack-up visual with short explanatory text and optional technical details. | `../assets/images/technology-foplp-package-stackup.jpeg`; `../assets/images/technology-top-side-cooling-stack.jpeg` |
| 5 | Benefits | Scannable metric cards, with qualifications and evidence adjacent to any approved numerical claim. | `../assets/images/technology-cooling-size-performance-benefits.jpeg` or `../assets/images/technology-thermal-imaging-comparison.jpeg` |
| 6 | Products | Five equal-weight cards with a brief role and benefit; do not imply individual images are specific products. | `../assets/images/products-novacora-power-chip.jpeg` |
| 7 | Applications | Overview followed by four solution cards. Use clear headings and concise expandable details. | `../assets/images/applications-power-solutions-overview.jpeg`, `../assets/images/applications-ai-server-gpu-power.jpeg`, `../assets/images/applications-uav-motor-drive.jpeg`, `../assets/images/applications-fast-wireless-charging.jpeg` |
| 8 | Hello | Quiet contact block with text address, email and site links. | No image required; do not use the location illustration as an authoritative map. |

Use the combined charging illustration for both fast charging and wireless/DC conversion if needed; do not imply it is a product photograph. The watermarked cooling-stack variant is not the default; use the unwatermarked asset listed above.

### Responsive Design Targets

| Viewport | Layout |
|---|---|
| 320–767 CSS px | Single column; compact menu; stacked actions if necessary; images fit the available width. |
| 768–1023 CSS px | Wider content blocks; up to two product/application cards per row where readable. |
| 1024 CSS px and above | Centered content with a maximum width around 1200 px; two-column feature blocks and up to three cards per row. |

Spacing, columns and type should adapt fluidly between these ranges. Maintain usable layout at 200% text zoom and at a 320 CSS-pixel viewport.

### Key Entities

- **Product category:** Name, description, relevant benefits and approved availability qualifiers.
- **Application solution:** Application range, approach, customizable parameters, system benefits and optional illustration.
- **Performance claim:** Value, comparison baseline, operating conditions, evidence and approval status.
- **Localized content:** Language, translated text and corresponding section.

### Assumptions and Content Dependencies

- This is a single landing page with in-page navigation; standalone product pages and downloads are not required.
- The source calls vertical power delivery “VDP”; the page uses the corrected abbreviation “VPD”.
- The source provides numerical comparisons but not enough test conditions or evidence to verify them. Technical and legal owners must approve claims, illustrations and translations before publication.
- Images are conceptual unless their provenance and accuracy have been verified. In particular, illustrative thermal images are not evidence of measured results.
- The Hello section is a contact destination, not a company profile. The existing Chinese site remains unchanged.

## Success Criteria

### Measurable Outcomes

- **SC-001:** At 320, 375, 768 and 1440 CSS-pixel widths, all seven content sections and both hero actions are reachable without page-level horizontal scrolling.
- **SC-002:** In each of the five languages, a reviewer can reach all five navigation destinations and find all five product categories and four application solutions.
- **SC-003:** A visitor can reach the technology section and contact information from the hero in one action each; the destination heading is visible after navigation.
- **SC-004:** All interactive controls can be reached and operated by keyboard, and their focus is visible; all meaningful images have localized alternatives.
- **SC-005:** All published numerical performance claims have an approved source and visible comparison conditions; unsupported figures are absent.
- **SC-006:** In a usability review of at least five target users, at least four can identify a relevant application and locate the sales email within two minutes on a mobile viewport.
