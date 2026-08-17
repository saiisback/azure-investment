# Azure Waves Investments Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished, responsive Azure Waves Investments LLC landing page that closely adapts the supplied reference layout and uses original generated imagery.

**Architecture:** Keep the route as a server component, move static copy and typed investment data into one content module, and isolate only the mobile navigation and investment selector as client components. Build the visual system in the existing stylesheet with CSS custom properties and responsive rules, while `next/image` handles generated raster assets.

**Tech Stack:** Next.js 16.3.1 App Router, React 19.2.8, TypeScript 5, Tailwind CSS 4 base import, CSS, `next/image`, `next/font`, Vitest, Testing Library, and built-in image generation.

## Global Constraints

- Preserve the supplied reference's dark outer canvas, framed warm-white page, cinematic hero proportions, centered editorial headings, investment-category panel, three benefit cards, asymmetric story section, statistics, image collage, and sector strip.
- Use charcoal, warm ivory, muted stone, and restrained Azure red accents drawn from `public/logo.png`.
- Generate original imagery; do not reuse or imitate the reference's people, scene, logos, or copyrighted imagery.
- Use no component library or runtime animation dependency.
- Do not make unsupported claims about returns, assets under management, partners, or regulatory status.
- Support keyboard navigation, visible focus, sufficient contrast, reduced motion, and viewports from 320px upward.
- Read the locally installed Next.js 16 documentation before writing code.
- Run component tests, ESLint, and the production build before completion.

---

## File Map

- Create `docs/design/references/azure-hero-section.png`, `azure-investments-section.png`, and `azure-story-section.png`: generated visual sources of truth.
- Create `docs/design/azure-waves-visual-analysis.md`: extracted tokens, proportions, and responsive translation.
- Create `public/images/azure-hero.png`, `azure-story-main.png`, and `azure-story-detail.png`: production photography.
- Modify `package.json` and `package-lock.json`; create `vitest.config.ts` and `test/setup.ts`: UI test foundation.
- Create `app/investment-content.ts` and its test: typed site content.
- Create `app/components/site-header.tsx` and its test: responsive navigation.
- Create `app/components/investment-explorer.tsx` and its test: interactive category panel.
- Modify `app/page.tsx`: semantic server-rendered landing-page composition.
- Modify `app/layout.tsx`: Azure metadata and editorial font setup.
- Modify `app/globals.css`: full responsive visual system and motion behavior.

---

### Task 1: Generate and Extract the Visual Source of Truth

**Files:**
- Create: `docs/design/references/azure-hero-section.png`
- Create: `docs/design/references/azure-investments-section.png`
- Create: `docs/design/references/azure-story-section.png`
- Create: `docs/design/azure-waves-visual-analysis.md`

**Interfaces:**
- Consumes: the user-supplied reference image and approved design spec.
- Produces: three readable section-specific UI references plus documented tokens and measurements used by all implementation tasks.

- [ ] **Step 1: Generate the hero/navigation reference**

Use the built-in image generator with the supplied reference as a composition reference:

```text
Use case: ui-mockup
Asset type: desktop landing-page hero and navigation reference, 1440 × 900 landscape
Primary request: create an original Azure Waves Investments LLC hero that preserves the supplied reference's proportions and editorial restraint without copying its imagery
Scene/backdrop: charcoal outer canvas framing a warm-white website, with a large rounded cinematic hero image
Subject: diversified investment group spanning real estate, private companies, and public markets
Style/medium: premium implementation-ready website mockup, contemporary editorial finance
Composition/framing: readable top navigation inside the hero; headline in the lower-right third; ample negative space; first content heading barely visible below
Color palette: #171614 charcoal, #F4F0E8 warm ivory, #D8D3C8 stone, #D71920 restrained red accent
Text (verbatim): "AZURE WAVES"; "Building Value Across Every Horizon"; "Explore Opportunities"
Constraints: large readable type, clean hero, no tiny UI, no chart collage, no nested cards, no third-party logos, no watermark
```

- [ ] **Step 2: Generate the investment-panel reference**

```text
Use case: ui-mockup
Asset type: desktop investment categories and value pillars section, 1440 × 1000 landscape
Primary request: create the next section of the same Azure Waves website in the same visual language
Scene/backdrop: warm ivory content surface with generous editorial whitespace
Composition/framing: centered two-line editorial heading; one pale-stone horizontal strategy panel with vertical selector left, description center, bold metric right; three compact benefit cards below
Color palette: #F4F0E8, #E2DED5, #B8B1A5, #171614, #D71920 used sparingly
Text (verbatim): "A considered range of investment strategies"; "Real Estate"; "Private Companies"; "Public Markets"; "Strategic Opportunities"; "Disciplined Strategy"; "Diversified Exposure"; "Long-Term Alignment"
Constraints: readable hierarchy, flat blocks, no dashboard styling, no nested cards, no third-party logos, no watermark
```

- [ ] **Step 3: Generate the story/network reference**

```text
Use case: ui-mockup
Asset type: desktop editorial company story, image collage, sector strip, and compact footer, 1440 × 1100 landscape
Primary request: create the concluding sections of the same Azure Waves website in the same design language
Scene/backdrop: warm ivory page with generous margins and thin charcoal rules
Composition/framing: centered brand statement above asymmetric two-column story; proof points left; one large and one narrow image right; text-only sector strip and compact charcoal footer
Color palette: #F4F0E8, #171614, #6E6A62, #D71920
Text (verbatim): "Investing with conviction, today and for generations."; "Patient Capital"; "Global Perspective"; "Property"; "Growth Equity"; "Listed Markets"; "Infrastructure"; "Strategic Capital"
Constraints: large readable type, realistic imagery, no fake performance claims, no third-party logos, no watermark
```

- [ ] **Step 4: Inspect and persist the references**

Open each output at full size. Regenerate any image whose headline scale, spacing, controls, or image composition cannot be clearly read. Copy approved outputs to the exact paths above.

- [ ] **Step 5: Record the extracted system**

Create `docs/design/azure-waves-visual-analysis.md` with concrete values under these headings:

```markdown
# Azure Waves Visual Analysis
## Source Images
## Color Tokens
## Typography Scale
## Desktop Grid and Spacing
## Hero Composition
## Investment Panel Composition
## Story and Sector Composition
## Radius, Border, and Icon Rules
## Responsive Translation
## Details Intentionally Omitted
```

Record one exact implementation value for every color, maximum width, gutter, aspect ratio, gap, radius, border, type size, line height, and breakpoint translation.

- [ ] **Step 6: Verify and commit**

```bash
file docs/design/references/*.png
rg -n '^## ' docs/design/azure-waves-visual-analysis.md
git add docs/design
git commit -m "design: establish Azure Waves visual direction"
```

Expected: three valid PNGs and all ten analysis headings.

---

### Task 2: Generate Production Photography

**Files:**
- Create: `public/images/azure-hero.png`
- Create: `public/images/azure-story-main.png`
- Create: `public/images/azure-story-detail.png`

**Interfaces:**
- Consumes: approved section references and `docs/design/azure-waves-visual-analysis.md`.
- Produces: text-free raster assets consumed by `app/page.tsx` through `next/image`.

- [ ] **Step 1: Generate the hero photograph**

```text
Use case: photorealistic-natural
Asset type: wide website hero, 3:2 landscape
Primary request: original cinematic image representing disciplined investment across the built environment and enterprise
Scene/backdrop: modern coastal business district at golden hour, refined stone-and-glass architecture, distant water, subtle human presence
Subject: one thoughtful investment principal in an architectural terrace setting, candid rather than posed
Composition/framing: person in the left third; negative space across lower-right and center for white headline copy; layered depth
Lighting/mood: late-afternoon natural light, calm, credible, enduring
Constraints: no text, logos, watermark, visible screens, charts, handshake, or exaggerated luxury
```

- [ ] **Step 2: Generate the main story photograph**

```text
Use case: photorealistic-natural
Asset type: editorial company-story image, 4:3 landscape
Primary request: senior investment professionals thoughtfully reviewing a physical architectural model in a refined studio
Scene/backdrop: daylight design studio with tactile wood, limestone, plans, and large windows
Subject: diverse group of three professionals in natural conversation, focused on the model rather than camera
Composition/framing: hands, faces, and model visible; no presentation screen
Constraints: no text, logos, watermark, handshake, or staged corporate expressions
```

- [ ] **Step 3: Generate the narrow detail photograph**

```text
Use case: photorealistic-natural
Asset type: narrow editorial website image, 2:3 portrait
Primary request: architectural detail connecting investment, place, and long-term stewardship
Scene/backdrop: sunlit modern facade meeting landscaped coastal vegetation
Subject: limestone geometry, glass reflection, olive foliage, subtle human silhouette for scale
Composition/framing: vertical layers and deep perspective suitable for a narrow crop
Constraints: no text, logos, watermark, or impossible architecture
```

- [ ] **Step 4: Validate and commit**

Reject outputs containing text, logos, malformed people, or unusable headline contrast. Copy approved files to the exact project paths.

```bash
file public/images/azure-hero.png public/images/azure-story-main.png public/images/azure-story-detail.png
git add public/images
git commit -m "assets: add original Azure Waves photography"
```

Expected: three valid PNGs.

---

### Task 3: Establish Tests and the Typed Content Model

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `vitest.config.ts`
- Create: `test/setup.ts`
- Create: `app/investment-content.test.ts`
- Create: `app/investment-content.ts`

**Interfaces:**
- Produces: `Strategy`, `Pillar`, `ProofPoint`, `navigation`, `strategies`, `pillars`, `proofPoints`, and `sectors` for page and client components.

- [ ] **Step 1: Install test-only dependencies and add the script**

```bash
npm install --save-dev vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

Add to `package.json`:

```json
"test": "vitest run"
```

- [ ] **Step 2: Configure Vitest**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { environment: "jsdom", setupFiles: ["./test/setup.ts"] },
});
```

Create `test/setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => cleanup());
```

- [ ] **Step 3: Write the failing content tests**

```ts
import { describe, expect, it } from "vitest";
import { navigation, pillars, proofPoints, sectors, strategies } from "./investment-content";

describe("investment content", () => {
  it("defines the four approved investment categories", () => {
    expect(strategies.map((strategy) => strategy.name)).toEqual([
      "Real Estate", "Private Companies", "Public Markets", "Strategic Opportunities",
    ]);
  });

  it("keeps every navigation target on the landing page", () => {
    expect(navigation.every((item) => item.href.startsWith("#"))).toBe(true);
  });

  it("contains the approved supporting groups", () => {
    expect(pillars).toHaveLength(3);
    expect(proofPoints).toHaveLength(3);
    expect(sectors).toHaveLength(5);
  });

  it("does not publish unsupported performance claims", () => {
    const copy = JSON.stringify({ strategies, pillars, proofPoints, sectors });
    expect(copy).not.toMatch(/guaranteed|annual return|assets under management|AUM/i);
  });
});
```

- [ ] **Step 4: Run the test to verify it fails**

Run: `npm test -- app/investment-content.test.ts`

Expected: FAIL because `app/investment-content.ts` does not exist.

- [ ] **Step 5: Implement the content model**

Create `app/investment-content.ts`:

```ts
export type Strategy = {
  name: "Real Estate" | "Private Companies" | "Public Markets" | "Strategic Opportunities";
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
};

export type Pillar = { title: string; description: string; icon: "compass" | "layers" | "horizon" };
export type ProofPoint = { value: string; title: string; description: string };

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Investments", href: "#investments" },
  { label: "Approach", href: "#approach" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
] as const;

export const strategies: Strategy[] = [
  { name: "Real Estate", eyebrow: "Tangible value", title: "Places built to endure", description: "We pursue well-located assets where thoughtful stewardship can create durable value for communities and capital partners.", metric: "01", metricLabel: "A long-horizon view of property" },
  { name: "Private Companies", eyebrow: "Patient partnership", title: "Backing ambitious operators", description: "We partner with resilient businesses and capable leadership teams at pivotal stages of growth.", metric: "02", metricLabel: "Aligned with enterprise builders" },
  { name: "Public Markets", eyebrow: "Disciplined access", title: "Opportunity with liquidity", description: "We seek quality, resilience, and asymmetric opportunity across listed markets through a research-led lens.", metric: "03", metricLabel: "Research before reaction" },
  { name: "Strategic Opportunities", eyebrow: "Selective conviction", title: "Capital for uncommon moments", description: "We evaluate distinctive situations that sit beyond traditional mandates while maintaining clear downside discipline.", metric: "04", metricLabel: "Flexible where insight matters" },
];

export const pillars: Pillar[] = [
  { title: "Disciplined Strategy", description: "Every decision begins with clear underwriting and a defined margin of safety.", icon: "compass" },
  { title: "Diversified Exposure", description: "Multiple asset classes create a broader foundation for long-term value.", icon: "layers" },
  { title: "Long-Term Alignment", description: "Patient capital keeps our interests connected to enduring outcomes.", icon: "horizon" },
];

export const proofPoints: ProofPoint[] = [
  { value: "04", title: "Investment pillars", description: "A focused mandate spanning real assets, enterprise, listed markets, and selective situations." },
  { value: "Long view", title: "Patient capital", description: "We prefer durable progress over short-term noise." },
  { value: "One lens", title: "Aligned decisions", description: "A consistent process connects each opportunity to the wider portfolio." },
];

export const sectors = ["Property", "Growth Equity", "Listed Markets", "Infrastructure", "Strategic Capital"] as const;
```

- [ ] **Step 6: Run the tests and commit**

```bash
npm test -- app/investment-content.test.ts
git add package.json package-lock.json vitest.config.ts test/setup.ts app/investment-content.ts app/investment-content.test.ts
git commit -m "test: establish investment content model"
```

Expected: four passing tests.

---

### Task 4: Build the Responsive Site Header

**Files:**
- Create: `app/components/site-header.test.tsx`
- Create: `app/components/site-header.tsx`

**Interfaces:**
- Consumes: `navigation` from `app/investment-content.ts`.
- Produces: default `SiteHeader` component with desktop navigation and mobile disclosure menu.

- [ ] **Step 1: Write the failing tests**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import SiteHeader from "./site-header";

describe("SiteHeader", () => {
  it("exposes the primary action", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "Explore Opportunities" })).toHaveAttribute("href", "#investments");
  });

  it("opens and closes mobile navigation", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);
    const toggle = screen.getByRole("button", { name: "Open navigation" });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Close navigation" }));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Verify the red state**

Run: `npm test -- app/components/site-header.test.tsx`

Expected: FAIL because `site-header.tsx` does not exist.

- [ ] **Step 3: Implement the header**

```tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { navigation } from "../investment-content";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label="Azure Waves Investments home">
        <Image src="/logo.png" alt="Azure Waves Investments LLC" width={1920} height={819} priority />
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
      <a className="button button--light header-cta" href="#investments">Explore Opportunities</a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}><span /><span /></button>
      {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}</nav>}
    </header>
  );
}
```

- [ ] **Step 4: Verify and commit**

```bash
npm test -- app/components/site-header.test.tsx
git add app/components/site-header.tsx app/components/site-header.test.tsx
git commit -m "feat: add responsive site navigation"
```

Expected: two passing tests.

---

### Task 5: Build the Investment Explorer

**Files:**
- Create: `app/components/investment-explorer.test.tsx`
- Create: `app/components/investment-explorer.tsx`

**Interfaces:**
- Consumes: `strategies` from `app/investment-content.ts`.
- Produces: default `InvestmentExplorer` with keyboard-operable category controls.

- [ ] **Step 1: Write the failing tests**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import InvestmentExplorer from "./investment-explorer";

describe("InvestmentExplorer", () => {
  it("shows Real Estate by default", () => {
    render(<InvestmentExplorer />);
    expect(screen.getByRole("button", { name: "Real Estate" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "Places built to endure" })).toBeVisible();
  });

  it("switches the visible strategy", async () => {
    const user = userEvent.setup();
    render(<InvestmentExplorer />);
    await user.click(screen.getByRole("button", { name: "Public Markets" }));
    expect(screen.getByRole("button", { name: "Public Markets" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "Opportunity with liquidity" })).toBeVisible();
    expect(screen.getByText("03")).toBeVisible();
  });
});
```

- [ ] **Step 2: Verify the red state**

Run: `npm test -- app/components/investment-explorer.test.tsx`

Expected: FAIL because `investment-explorer.tsx` does not exist.

- [ ] **Step 3: Implement the selector**

```tsx
"use client";

import { useState } from "react";
import { strategies } from "../investment-content";

export default function InvestmentExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = strategies[activeIndex];
  return (
    <div className="investment-explorer">
      <div className="investment-explorer__tabs" aria-label="Investment categories">
        {strategies.map((strategy, index) => <button key={strategy.name} type="button" aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>{strategy.name}</button>)}
      </div>
      <article className="investment-explorer__story" aria-live="polite">
        <p className="eyebrow">{active.eyebrow}</p><h3>{active.title}</h3><p>{active.description}</p>
      </article>
      <aside className="investment-explorer__metric" aria-label={`${active.name}: ${active.metricLabel}`}>
        <span aria-hidden="true">↗</span><strong>{active.metric}</strong><p>{active.metricLabel}</p>
      </aside>
    </div>
  );
}
```

- [ ] **Step 4: Verify and commit**

```bash
npm test -- app/components/investment-explorer.test.tsx
git add app/components/investment-explorer.tsx app/components/investment-explorer.test.tsx
git commit -m "feat: add interactive investment explorer"
```

Expected: two passing tests.

---

### Task 6: Compose and Style the Landing Page

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `SiteHeader`, `InvestmentExplorer`, `pillars`, `proofPoints`, `sectors`, `public/logo.png`, and the generated photographs.
- Produces: the `/` landing page and responsive global design system.

- [ ] **Step 1: Read the local framework guides completely**

```bash
sed -n '1,260p' node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md
sed -n '1,320p' node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md
sed -n '1,320p' node_modules/next/dist/docs/01-app/01-getting-started/11-css.md
sed -n '1,340p' node_modules/next/dist/docs/01-app/01-getting-started/12-images.md
sed -n '1,300p' node_modules/next/dist/docs/01-app/01-getting-started/13-fonts.md
sed -n '1,300p' node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md
```

- [ ] **Step 2: Replace starter metadata and fonts**

Use this setup in `app/layout.tsx`:

```tsx
import { Cormorant_Garamond, Geist } from "next/font/google";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Azure Waves Investments | Building Enduring Value",
  description: "Azure Waves Investments LLC pursues disciplined opportunities across real estate, private companies, public markets, and strategic investments.",
};
```

Apply both font variables to `<html>` and retain the semantic body wrapper.

- [ ] **Step 3: Compose the semantic page**

Replace `app/page.tsx` with a server component using this composition (extract `PillarIcon` above `Home` as an inline-SVG helper that returns a distinct path for each `Pillar["icon"]` value):

```tsx
import Image from "next/image";
import InvestmentExplorer from "./components/investment-explorer";
import SiteHeader from "./components/site-header";
import { pillars, proofPoints, sectors, type Pillar } from "./investment-content";

function PillarIcon({ name }: { name: Pillar["icon"] }) {
  if (name === "compass") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="m15 9-2 4-4 2 2-4 4-2Z" /></svg>;
  }
  if (name === "layers") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 8 4-8 4-8-4 8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15h18M5 12h14M8 9h8M12 4v3" /><circle cx="12" cy="15" r="1" /></svg>;
}

<main id="top" className="outer-canvas">
  <div className="outer-brand">
    <Image src="/logo.png" alt="Azure Waves Investments LLC" width={1920} height={819} priority />
  </div>
  <div className="site-frame">
    <section className="hero" aria-labelledby="hero-title">
      <Image className="hero__image" src="/images/azure-hero.png" alt="Investment leader overlooking a contemporary coastal business district" fill priority sizes="(max-width: 760px) 100vw, 90vw" />
      <div className="hero__shade" aria-hidden="true" />
      <SiteHeader />
      <div className="hero__copy">
        <p className="eyebrow">Azure Waves Investments LLC</p>
        <h1 id="hero-title">Building Value <span>Across Every Horizon</span></h1>
        <p>Disciplined capital. Diversified perspective. Enduring ambition.</p>
        <a className="text-link text-link--light" href="#investments">Explore our approach <span aria-hidden="true">↗</span></a>
      </div>
      <a className="scroll-cue" href="#investments"><span aria-hidden="true">↓</span> Scroll to discover</a>
    </section>

    <section id="investments" className="investment-section" aria-labelledby="investment-title">
      <header className="section-heading">
        <p className="eyebrow">Where we invest</p>
        <h2 id="investment-title">A considered range of <em>investment strategies</em></h2>
      </header>
      <InvestmentExplorer />
      <div className="pillars">
        {pillars.map((pillar) => <article className="pillar" key={pillar.title}><PillarIcon name={pillar.icon} /><div><h3>{pillar.title}</h3><p>{pillar.description}</p></div></article>)}
      </div>
    </section>

    <section id="about" className="story-section" aria-labelledby="story-title">
      <header className="story-heading">
        <p className="brand-kicker">Azure Waves Investments</p>
        <h2 id="story-title">Investing with conviction, <em>today and for generations.</em></h2>
      </header>
      <div className="story-grid">
        <div className="proof-grid">{proofPoints.map((point) => <article key={point.title}><strong>{point.value}</strong><h3>{point.title}</h3><p>{point.description}</p></article>)}</div>
        <div id="insights" className="story-media">
          <Image className="story-media__main" src="/images/azure-story-main.png" alt="Investment professionals reviewing an architectural model" width={1600} height={1200} />
          <Image className="story-media__detail" src="/images/azure-story-detail.png" alt="Sunlit contemporary architecture beside coastal landscaping" width={800} height={1200} />
        </div>
      </div>
    </section>

    <section id="approach" className="sector-strip" aria-labelledby="sector-title">
      <p id="sector-title">A connected view across markets</p>
      <div>{sectors.map((sector) => <span key={sector}>{sector}</span>)}</div>
    </section>

    <footer id="contact" className="site-footer">
      <div><p className="eyebrow">Start a conversation</p><h2>Opportunity begins with perspective.</h2></div>
      <a className="button button--light" href="mailto:info@azurewavesinvestments.com">Contact Azure Waves</a>
      <p className="site-footer__legal">© 2026 Azure Waves Investments LLC. Investments involve risk and may lose value.</p>
    </footer>
  </div>
</main>
```

Use this hero copy exactly:

```text
Azure Waves Investments LLC
Building Value Across Every Horizon
Disciplined capital. Diversified perspective. Enduring ambition.
Explore our approach
```

Use this story heading exactly:

```text
Investing with conviction, today and for generations.
```

Use inline SVG only for three simple pillar icons and mark each `aria-hidden="true"`. Give generated images descriptive alt text.

- [ ] **Step 4: Implement the visual tokens and desktop layout**

Start `app/globals.css` with:

```css
@import "tailwindcss";

:root {
  --ink: #171614;
  --ink-soft: #24211f;
  --ivory: #f4f0e8;
  --paper: #fbf9f4;
  --stone: #e2ded5;
  --stone-deep: #b8b1a5;
  --muted: #6e6a62;
  --azure-red: #d71920;
  --line: color-mix(in srgb, var(--ink) 12%, transparent);
  --radius-frame: 28px;
  --radius-panel: 18px;
  --content-max: 1320px;
}

html { scroll-behavior: smooth; }
body { margin: 0; background: var(--ink); color: var(--ink); font-family: var(--font-sans), sans-serif; }
* { box-sizing: border-box; }
a { color: inherit; text-decoration: none; }
button, a { -webkit-tap-highlight-color: transparent; }
:focus-visible { outline: 2px solid var(--azure-red); outline-offset: 4px; }
```

Implement the exact values recorded in `docs/design/azure-waves-visual-analysis.md` for `.outer-canvas`, `.outer-brand`, `.site-frame`, `.hero`, `.site-header`, `.hero__copy`, `.investment-section`, `.investment-explorer`, `.pillars`, `.story-section`, `.story-grid`, `.proof-grid`, `.story-media`, `.sector-strip`, and `.site-footer`. Keep the hero free of cards and keep the headline at four lines or fewer.

- [ ] **Step 5: Add responsive and reduced-motion rules**

```css
@media (max-width: 1024px) {
  .outer-canvas { padding-inline: 24px; }
  .investment-explorer { grid-template-columns: minmax(170px, 0.7fr) 1.3fr minmax(210px, 0.8fr); }
  .story-grid { grid-template-columns: minmax(260px, 0.8fr) 1.2fr; }
}

@media (max-width: 760px) {
  .outer-canvas { padding: 0; }
  .outer-brand, .desktop-nav, .header-cta { display: none; }
  .site-frame { border-radius: 0; }
  .menu-toggle { display: inline-flex; }
  .investment-explorer, .story-grid { grid-template-columns: 1fr; }
  .story-media { grid-template-columns: minmax(0, 1fr) minmax(88px, 0.28fr); }
}

@media (min-width: 761px) {
  .menu-toggle, .mobile-nav { display: none; }
}

@media (max-width: 420px) {
  .site-header { padding-inline: 18px; }
  .hero__copy, .investment-section, .story-section, .sector-strip, .site-footer { padding-inline: 20px; }
  .hero__copy h1 { font-size: clamp(2.7rem, 14vw, 4rem); }
  .story-media { grid-template-columns: 1fr; }
  .story-media__detail { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

At 760px and below, hide `.desktop-nav` and `.header-cta`, show `.menu-toggle`, stack the investment panel, use a single-column story, and remove the frame radius. Above 760px, hide `.menu-toggle` and `.mobile-nav`.

- [ ] **Step 6: Run automated checks and commit**

```bash
npm test
npm run lint
npm run build
git add app/page.tsx app/layout.tsx app/globals.css
git commit -m "feat: build Azure Waves investment landing page"
```

Expected: all tests pass, ESLint reports no errors, and Next.js completes a production build for `/`.

---

### Task 7: Browser Verification and Visual Refinement

**Files:**
- Modify if a defect is found: `app/page.tsx`
- Modify if a defect is found: `app/globals.css`
- Modify if a defect is found: `app/components/site-header.tsx`
- Modify if a defect is found: `app/components/investment-explorer.tsx`

**Interfaces:**
- Consumes: complete landing page.
- Produces: verified desktop and mobile behavior with no visual or interaction defects.

- [ ] **Step 1: Start and open the site**

```bash
npm run dev
```

Open the reported local URL in the browser.

- [ ] **Step 2: Verify desktop at 1440 × 1000**

Confirm:

```text
The logo is readable above and inside the framed site.
The hero and first content section match the reference's proportions.
The hero headline remains readable against the generated image.
The category panel has three distinct zones without nested-card styling.
The story collage balances the proof points.
The sector strip and footer complete the framed page cleanly.
No unsupported numeric performance claim appears.
```

- [ ] **Step 3: Verify interactions**

Activate all four category buttons with mouse and keyboard. Confirm heading, description, metric, and pressed state update together. Confirm each navigation anchor reaches its matching section and every focus state is visible.

- [ ] **Step 4: Verify responsive layouts**

Inspect 1024 × 768, 768 × 1024, 390 × 844, and 320 × 568. Confirm the mobile menu opens, closes, and closes after selecting a link. Confirm there is no horizontal scroll, clipped text, or broken image crop.

- [ ] **Step 5: Run final verification**

```bash
npm test
npm run lint
npm run build
git status --short
```

Expected: tests, lint, and build pass. Status shows only intentional project changes.

- [ ] **Step 6: Commit refinements only if files changed**

```bash
git add app public/images
git commit -m "fix: refine responsive landing page details"
```

Do not create an empty commit when browser verification requires no edits.
