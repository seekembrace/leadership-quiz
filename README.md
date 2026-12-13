# Live Leadership Assessment Web App (v3)

A zero-dependency, mobile-first web app built for a 45-minute live leadership presentation (**11 presenters**, **5 classic leadership styles**).

## What's New in v3
1. **Audience-Tailored Prompts & Clean Report Output (`localStorage` key `leadership_quiz_v3`):**
   - Balances leading teams with study/work habits across all 10 trade-off Likert questions (`1–5`).
   - Removes raw numbers from the Leadership Report banner, Radar labels, and copied text so attendees focus on profile insights rather than score-chasing.
   - Includes the reflection disclaimer: *"A reflection exercise, not a validated assessment."*
2. **Part 6: Tap-to-Rank + 48-Hour Crunch Instinct:**
   - **Q1 (Tap-to-Rank):** Attendees tap all 5 leadership principles in priority order (`1–5`, tapping again removes and renumbers; includes **Clear order**).
   - **Q2 (Crunch Move):** Captures first instinct when a team assignment is 48 hours from deadline.
   - **Deterministic Scoring:** Style score = sum of its two Likert items (`2–10`). Ties are broken strictly by Q1 rank order (zero bonuses/penalties, zero unresolved ties). Q2 crunch is not scored—it is compared against the Dominant style alongside a tailored `CRUNCH_LINES` reflection.
3. **Hooked Pacing & Slide Unlock Codes:**
   - **Part 1 — Transformational:** Open at start
   - **Part 2 — Autocratic:** `DECIDE` (`?part=2&code=DECIDE`)
   - **Part 3 — Democratic:** `LISTEN` (`?part=3&code=LISTEN`)
   - **Part 4 — Transactional:** `METRICS` (`?part=4&code=METRICS`)
   - **Part 5 — Laissez-Faire:** `TRUST` (`?part=5&code=TRUST`)
   - **Part 6 — Priorities & Crunch:** `VENN` (`?part=6&code=VENN`)
   - Unlocking Part `N` automatically unlocks `1..N` so latecomers can navigate back smoothly.
4. **20-Pair Synergy Matrix & 4-Tier CEO Matcher:**
   - All 20 ordered Dominant + Supporting pairs map to an archetype, **Your Leadership Edge & Watch-Out**, and **Exact Match / Mirror Match / Closest Dominant Match** across Global and Indian CEOs.
   - Includes **One thing to try** on the Blind Spot card and one-tap **Copy My Profile** + `@media print` styling.

---

## Hidden Presenter Controls
- **5-Tap Trigger:** Tap the `"Live Leadership Assessment"` pill in the top-left **5 times within 3 seconds**.
- **Presenter URL:** Open `https://your-hosted-url/?presenter=1` to toggle **Demo Mode** or copy per-part QR deep-links.

---

## 60-Second Free Hosting & Local Testing
- Host statically by dropping this folder onto [app.netlify.com/drop](https://app.netlify.com/drop) or pushing to GitHub Pages / Vercel.
- Run locally:
  ```powershell
  python -m http.server 8080
  ```
