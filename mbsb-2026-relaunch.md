# MBSB 2.0 RELAUNCH SPEC (supersedes design-upgrade.md, this is the single source of truth)

Execute everything in order. This corrects the site to the client's confirmed 2026 workplan AND applies the premium design upgrade. Some design items may already be partially done from an earlier pass; verify each and apply whatever is missing rather than duplicating. Do not add new npm dependencies. On any build error: stop, show the exact error, wait.

## 0. BRANCH AND SERVER SAFETY

Work on branch design-upgrade (create it if it does not exist). Never commit or push to main in this session. Before any npm run build, kill any dev server on port 3001 to avoid the .next collision.

## 1. GLOBAL CONTENT CORRECTIONS (2026 truth, replaces 2025 carryover)

These facts come from the client's official MBSB 2.0 workplan. Update lib/event-data.ts as the single source of truth:

- Venue everywhere becomes: Ruby Hall, The Zone, Gbagada, Lagos
- Dates unchanged: Thursday 5th and Friday 6th November 2026, countdown target unchanged
- THEME: Remove every occurrence of "Acres of Diamond" and "Acre of Diamond" from the entire project: hero, About, convener quote, CTA section, FAQ, metadata, ghost type, comments. Grep to confirm zero matches remain. The 2026 positioning is four focus pillars: Scaling, Operations, Strategy, and Governance.
- REGISTRATION: Replace the tix.africa URL with a single TICKET_URL constant set to https://selar.com with this comment: PENDING CAST CONFIRMATION, replace with the official MBSB Selar store URL. Every ticket button uses this constant. Update the FAQ registration answer to say registration is via the official Selar page.
- ORGANISER line unchanged: Mainland Bootcamp and CAST PR. Convener: Babajide Benson.

## 2. HERO

- Eyebrow: "MBSB 2.0" plus a separator plus "November 5 and 6, 2026"
- Headline unchanged: "MAINLAND BUSINESS STRATEGY BOOTCAMP"
- New supporting line under the headline, before the logistics subline: "Scaling. Operations. Strategy. Governance." styled as four spaced words with azure separators, medium weight, wide tracking
- Logistics subline: "Thursday 5th and Friday 6th November 2026. Ruby Hall, The Zone, Gbagada, Lagos. 9:30AM to 4:30PM daily."
- CTA: "Get Early Bird Access" linking to TICKET_URL
- Countdown stays

## 3. ABOUT (new 2026 copy, drafted for client review)

Mark the whole block with comment: PENDING CAST CONFIRMATION, drafted copy.
Section title: "Built for Operators Who Are Ready to Scale"
Body: "The Mainland Business Strategy Bootcamp (MBSB) is a 2-day strategy masterclass for business owners, entrepreneurs and mid-senior managers. MBSB 2.0 is built around four pillars: Scaling, Operations, Strategy, and Governance. Over two days at Ruby Hall, The Zone, you will work through the systems that take a business from founder-run to built-to-last, guided by leaders who have done it at national scale."
Checklist title: "You will learn how to:" with exactly these four items:
1. "Scale beyond the founder: distribution, capital readiness, and growth systems."
2. "Run tighter operations: processes, talent, and performance that hold at volume."
3. "Sharpen strategy: position your business for macro-economic shifts and new market realities."
4. "Institutionalize governance: legal structure, compliance, and boards that protect the business."
Keep the Date, Time, Venue info card row (venue updated to Ruby Hall).

## 4. TOPICS SECTION BECOMES THE FOUR PILLARS

Replace the 10-pill grid with four substantial pillar cards in a 4-column grid (2x2 on mobile): Scaling, Operations, Strategy, Governance. Each card: an index number (01 to 04), the pillar name large in Archivo 800, and one supporting line in muted:
- Scaling: "Growth systems, market expansion, and capital readiness."
- Operations: "Process, performance management, and high-performing talent."
- Strategy: "Positioning, sales, and digital transformation."
- Governance: "Legal structure, compliance, and institutional discipline."
Section title: "The Four Pillars of MBSB 2.0". Comment: PENDING CAST CONFIRMATION on the supporting lines.

## 5. SPEAKERS SECTION BECOMES THE 2026 TEASER

The 2026 lineup is not confirmed, and displaying unconfirmed names would damage the client's outreach. Replace the current faculty grid with a premium teaser:
1. Section title: "The 2026 Faculty Is Being Assembled". Subtitle: "Leaders who have built and governed at national scale. Announced one by one."
2. A grid of 8 elegant mystery cards, same card dimensions as the old speaker cards: ink or royal-deep gradient face, a large Archivo 900 index number (01 to 08) at low opacity, and a small azure category label at the bottom of each card. Categories, in this order: Keynote, Keynote, Enterprise Scale, Corporate Governance, Finance and Capital, Talent and HR, Digital Transformation, Sales and Growth. No names, no initials, no photos, nothing guessable.
3. Under the grid, one line in muted: "First speakers announced soon."
4. ARCHITECTURE FOR REVEALS: build the card so a confirmed speaker is a data change only: when a speaker entry in event-data has confirmed: true with name, photo, talk, and optional linkedinUrl, that card renders as a full speaker card (photo, name, talk, azure border hover, and the LinkedIn click-through behavior below). Unconfirmed entries render as mystery cards. This makes every future announcement a one-entry edit plus push.
5. LINKEDIN CLICK-THROUGH (for confirmed speakers): optional linkedinUrl field, null by default, never invented. When present, the whole card is a link, new tab, rel noopener, aria-label "NAME on LinkedIn", small circular inline-SVG LinkedIn chip fades in on hover at top right of the photo. When null: not a link.

## 6. PAST EDITION STRIP (credibility without confusion)

Directly under the 2026 teaser, add a compact horizontal strip titled "The 2025 Faculty" with one line: "MBSB 1.0 brought together ten leading practitioners across brand, legal, tax, HR, sales, operations, and AI." Then a single row of small circular avatars (photos from public/images/speakers if present, initials fallback), around 56px, slightly overlapping, with names on hover via title attribute only. The ten 2025 names: Lampe Omoyele, Dr. Adeyinka Hassan, Tolulope Olorundero, Adeniyi Bamgboye, Kemi Shonubi, Chukwudi Ezugwu, Joseph Edgar, Adebimpe Osanyituyi, Olusegun Enitan Dada, Lanre Bamsata. This strip is clearly labeled 2025 and visually subordinate to the 2026 teaser.

## 7. AGENDA BECOMES THE 2026 SKELETON

Replace the 2025-talk-based agenda entirely. Keep the two-tab structure and animations. Comment: PENDING CAST CONFIRMATION, structure from the client workplan, session details follow speaker confirmations.
Day 1, Thursday 5th November: 9:30AM Registration and Welcome; 10:00AM Opening Keynote; 11:30AM Masterclass Block: Scaling; 1:00PM Lunch and Networking; 2:00PM Masterclass Block: Operations; 3:30PM Panel and Q&A; 4:30PM Close of Day 1.
Day 2, Friday 6th November: 9:30AM Day 2 Kickoff; 10:00AM Keynote; 11:30AM Masterclass Block: Strategy; 1:00PM Lunch and Networking; 2:00PM Masterclass Block: Governance; 3:00PM Pitch Competition; 4:00PM Sponsor Spotlights and Closing Remarks.
Line under tabs: "Draft outline. Full sessions announced with the faculty."

## 8. GALLERY

Unchanged in concept: "Inside MBSB 1.0", "Moments from the 2025 edition", the 3D carousel. If real photos exist in public/images/gallery, run the optimization flow (rename mbsb-01.jpg onward, max 1600px, 200 to 400KB, strip metadata, back up originals to originals-backup/ at project root, gitignore it). If the folder is still empty, keep placeholder tiles.

## 9. TICKETS (2026 pricing from the workplan)

Comment: PENDING CAST CONFIRMATION, pricing per client workplan, awaiting explicit sign-off.
Two cards. These are price phases, not access levels, so frame them that way:
- Card 1: "Early Bird", NGN 80,000, badge "Save NGN 20,000", marked as limited-time
- Card 2: "Regular", NGN 100,000
Identical benefits list on both, from the workplan: "Full access to both bootcamp days", "All keynotes, masterclasses, and the pitch competition", "Executive workbook and delegate kit", "Certificate of Attendance", "Compiled speaker slides after the event".
Both buttons link to TICKET_URL. Button text: "Get Early Bird Access" and "Register at Regular Rate".
Remove all references to Executive NGN 49,999 and Premium NGN 99,999.

## 10. SPONSORSHIP SECTION (now a primary goal, sponsors unconfirmed)

Remove the six 2025 partner badges entirely. The section becomes a stronger sponsorship pitch, since securing sponsors is an active client goal:
- Title: "Partner With MBSB 2.0"
- Line: "Put your brand in front of hundreds of ambitious business owners, entrepreneurs, and decision makers across two days in Lagos, with media coverage across radio and TV."
- Keep the Become a Sponsor button (mailto placeholder with its PENDING comment).
- Add a muted line: "Sponsorship and media partners announced soon."

## 11. CONVENER

Keep the section and layout. Replace the quote with this drafted line, comment PENDING CAST CONFIRMATION: "MBSB 2.0 is where serious operators come to build businesses that outlast them." Attributed: Babajide Benson, Convener. Photo babajide-benson if present, initials fallback otherwise.

## 12. FAQ (2026 revisions)

Update these answers, keep the accordion behavior:
1. Online or in-person: unchanged except venue becomes Ruby Hall, The Zone, Gbagada, Lagos.
2. What is included: "Every ticket covers full access to both days, all keynotes and masterclasses, the pitch competition, the executive workbook and delegate kit, and a Certificate of Attendance. Compiled speaker slides are shared with all verified participants after the event."
3. Refund: unchanged, PENDING comment stays.
4. Who should attend: unchanged.
5. Recorded: unchanged, PENDING comment stays.
6. How do I register: "Registration is on the official MBSB Selar page. Choose Early Bird or Regular, complete payment, and your confirmation arrives by email." Link uses TICKET_URL.

## 13. CTA SECTION

Headline: "Build a Business That Scales and Lasts." Subline: "Two days in Lagos. Scaling, Operations, Strategy, and Governance." Button: "Get Early Bird Access" to TICKET_URL. Comment: PENDING CAST CONFIRMATION on the headline copy.

## 14. METADATA

Title: "MBSB 2.0 | Mainland Business Strategy Bootcamp | November 2026"
Description: "A 2-day strategy masterclass on Scaling, Operations, Strategy, and Governance for business owners, entrepreneurs and mid-senior managers. November 5 and 6, 2026, Ruby Hall, The Zone, Gbagada, Lagos."

## 15. DESIGN UPGRADE (verify each, apply what is missing)

A. TYPOGRAPHY: Display Archivo 700 to 900 via next/font/google, body Inter 400 to 600. Remove Barlow Condensed and Poppins entirely. Tight tracking on large sizes (-0.02em, hero -0.03em). Mixed-case section titles; uppercase only for small wide-tracked labels. Hero headline clamp roughly 3rem to 7.5rem, weight 900, line-height near 0.95. Stats band numerals oversized, tabular. After swap, contrast-check changed text, fix failures.
B. FLOATING DOCK NAV: fixed bottom center. Circular logo button (mbsb-logo.png, or "MBSB" text if it reads poorly small) that scrolls to top, plus a rounded-full ink pill at about 85 percent opacity with backdrop blur containing: About, Faculty, Agenda, Gallery, FAQ, and an azure filled "Tickets" item. Hidden during hero, springs up after scrolling past it, active-section highlight, floating shadow. Top navbar simplifies to logo left and ticket button right. Mobile below 1024px: compact dock (logo, About, Faculty, Tickets, menu icon opening the existing mobile menu), page gets bottom padding equal to dock height plus safe-area-inset-bottom. Nav element, aria-label, keyboard reachable, reduced motion fades instead of springs.
C. SECTION RHYTHM: numbering 01 onward as small azure indexes beside section eyebrows. Full-bleed photo break between About and the Pillars using the strongest gallery image if photos exist (60vh, slow parallax, overlay line in large Archivo 800: "Two days that change how you run your business.", dark bottom gradient); skip this section entirely if the gallery is still placeholders. Ghost type behind the gallery: the word "LAGOS" in Archivo 900 outline, very low opacity, partially off-canvas. Noise grain overlay (inline SVG data URI, around 0.04 opacity) on ink and royal-deep sections only. Convener flips to editorial asymmetry: photo large left with slight negative top margin, quote right in large Archivo with a big azure quotation mark.
D. Keep every existing animation from the motion pass. Never stack a second entrance animation on an element that has one.

## 16. STATS BAND UPDATE

The old "10 Faculty Experts" claim is unconfirmed for 2026. New four items: "2 Days", "4 Pillars", "1 Pitch Competition", "1 Blueprint".

## 17. FINAL VERIFICATION, in order

1. Grep for "Acres" and "Diamond": zero matches anywhere.
2. Grep for "49,999", "99,999", "tix.africa": zero matches.
3. Grep for em dashes and en dashes: zero matches.
4. Kill dev server, clean npm run build, zero errors, restart dev.
5. Screenshots at 1440 and 390: hero, pillars, 2026 teaser grid with the 2025 strip below it, agenda, tickets, dock visible after scroll.
6. Reduced-motion check: dock fades, carousel falls back to grid.
7. Report every file changed and list every PENDING CAST CONFIRMATION comment with line references.

Then stop. Do not commit. Review happens on localhost first.
