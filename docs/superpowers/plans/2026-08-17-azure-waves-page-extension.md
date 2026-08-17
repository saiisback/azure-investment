# Azure Waves Page Extension Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the Azure Waves landing page with six investment areas, three additional editorial sections, and four original photographs while preserving the current brand and responsive behavior.

**Architecture:** Keep the page as a Next.js Server Component and expand the existing typed content model so the new sections remain data-driven. The existing client-side explorer consumes the expanded strategy array without a new state layer. New below-the-fold photography is generated first, stored under `public/images/`, and rendered with `next/image` using explicit responsive sizing.

**Tech Stack:** Next.js 16.3.1 App Router, React 19, TypeScript, native CSS, `next/image`, Vitest, Testing Library, built-in image generation.

## Global Constraints

- Preserve the existing navigation labels and the approved hero composition.
- Use six investment areas: Real Estate, Private Companies, Public Markets, Private Credit, Infrastructure, Strategic Opportunities.
- Add exactly three sections: Opportunities in Focus, How We Invest, Perspectives.
- Add exactly four original, photorealistic images with no text, logos, or watermarks.
- Keep the warm ivory, charcoal, stone, and Azure-red palette unchanged.
- Do not publish fabricated returns, AUM, portfolio companies, testimonials, or deal counts.
- Do not add em-dash characters, scroll cues, decorative dots, image-overlay labels, or equal three-card rows.
- Preserve desktop, tablet, and 320px mobile support with no horizontal overflow.

---

### Task 1: Expand the Typed Investment Content Model

**Files:**
- Modify: `app/investment-content.test.ts`
- Modify: `app/investment-content.ts`
- Test: `app/investment-content.test.ts`

**Interfaces:**
- Produces: `strategies: Strategy[]` with six entries.
- Produces: `opportunityFocus: OpportunityFocus[]` with three entries.
- Produces: `investmentProcess: InvestmentProcessItem[]` with four entries.
- Produces: `perspectiveLinks: PerspectiveLink[]` with two entries.
- Produces: `sectors` with six labels.
- Consumes: no new external interfaces.

- [ ] **Step 1: Write failing content-model tests**

Update the category assertion to expect all six approved strategy names. Add assertions that opportunity focus has three items and four unique image paths across opportunity focus plus the perspective feature. Assert that the process action labels equal `Originate`, `Test`, `Commit`, and `Steward`.

```ts
expect(strategies.map((strategy) => strategy.name)).toEqual([
  "Real Estate",
  "Private Companies",
  "Public Markets",
  "Private Credit",
  "Infrastructure",
  "Strategic Opportunities",
]);

expect(opportunityFocus).toHaveLength(3);
expect(investmentProcess.map((item) => item.title)).toEqual([
  "Originate",
  "Test",
  "Commit",
  "Steward",
]);
expect(
  new Set([
    ...opportunityFocus.map((item) => item.image),
    perspectiveFeature.image,
  ]).size,
).toBe(4);
```

- [ ] **Step 2: Run the focused test and confirm it fails**

Run: `npm test -- app/investment-content.test.ts`

Expected: FAIL because the new exported collections and two strategies do not exist.

- [ ] **Step 3: Implement the expanded content model**

Add `Private Credit` and `Infrastructure` to the `Strategy["name"]` union and append entries with metrics `04` and `05`. Update Strategic Opportunities to metric `06`. Add typed collections for the three new sections and update `sectors` to include `Private Credit`.

Use these strategy titles:

```ts
"Income with discipline"
"Systems that move economies"
"Capital for uncommon moments"
```

Use these section content labels:

```ts
export const investmentProcess = [
  { title: "Originate", description: "Find situations where access, timing, and insight create a genuine edge." },
  { title: "Test", description: "Challenge the thesis through research, underwriting, and downside scenarios." },
  { title: "Commit", description: "Allocate with conviction when risk, structure, and alignment meet our standard." },
  { title: "Steward", description: "Stay engaged, measure progress, and protect long-term value after investment." },
] as const;
```

- [ ] **Step 4: Run the focused test and confirm it passes**

Run: `npm test -- app/investment-content.test.ts`

Expected: all content-model tests PASS.

- [ ] **Step 5: Commit the content-model change**

```bash
git add app/investment-content.ts app/investment-content.test.ts
git commit -m "feat: expand Azure Waves investment scope"
```

### Task 2: Generate Four Original Investment Images

**Files:**
- Create: `public/images/azure-focus-real-estate.png`
- Create: `public/images/azure-focus-private-company.png`
- Create: `public/images/azure-focus-public-markets.png`
- Create: `public/images/azure-perspectives-infrastructure.png`

**Interfaces:**
- Produces: four stable public image paths consumed by `opportunityFocus` and `perspectiveFeature`.
- Consumes: the current site photography as visual context only, not as edit targets.

- [ ] **Step 1: Generate the real-estate image**

Use the built-in image generation tool with this prompt:

```text
Use case: photorealistic-natural
Asset type: investment landing page editorial image
Primary request: a premium coastal mixed-use district with contemporary stone and glass architecture, active public realm, landscaped terraces, and water nearby
Style/medium: photorealistic architectural editorial photography
Composition/framing: wide landscape, eye-level, strong depth, no copy space requirement
Lighting/mood: warm late-afternoon coastal light, restrained and credible
Color palette: warm limestone, charcoal glass, muted greenery, natural blue-gray water
Constraints: no text, no logos, no watermark, no exaggerated luxury, no recognizable brands
```

Save the selected result as `public/images/azure-focus-real-estate.png`.

- [ ] **Step 2: Generate the private-company image**

Generate a portrait editorial photograph of a founder and two operators inside a clean advanced-manufacturing facility, candid discussion beside real equipment, naturally lit, diverse team, no text, no logos, no watermark, no staged handshake. Save as `public/images/azure-focus-private-company.png`.

- [ ] **Step 3: Generate the public-markets image**

Generate a landscape editorial photograph of three investment researchers reviewing reports in a contemporary workspace, candid and analytical, soft daylight, subtle screens with no readable numbers or company marks, no text, no logos, no watermark. Save as `public/images/azure-focus-public-markets.png`.

- [ ] **Step 4: Generate the infrastructure image**

Generate a wide cinematic photograph of modern energy and water infrastructure integrated into a coastal landscape, realistic scale, late-afternoon light, restrained industrial detail, no text, no logos, no watermark. Save as `public/images/azure-perspectives-infrastructure.png`.

- [ ] **Step 5: Inspect and validate all image assets**

Run: `sips -g pixelWidth -g pixelHeight public/images/azure-focus-*.png public/images/azure-perspectives-infrastructure.png`

Expected: four readable raster files, each at least 1024px on its longest edge. Inspect each asset visually for subject, composition, realism, and absence of text or logos.

- [ ] **Step 6: Commit the image assets**

```bash
git add public/images/azure-focus-real-estate.png public/images/azure-focus-private-company.png public/images/azure-focus-public-markets.png public/images/azure-perspectives-infrastructure.png
git commit -m "assets: add investment editorial photography"
```

### Task 3: Extend Explorer Interaction Coverage

**Files:**
- Modify: `app/components/investment-explorer.test.tsx`
- Test: `app/components/investment-explorer.test.tsx`

**Interfaces:**
- Consumes: expanded `strategies` from Task 1.
- Produces: regression coverage for the two new explorer states.

- [ ] **Step 1: Add interaction tests for Private Credit and Infrastructure**

```tsx
it.each([
  ["Private Credit", "Income with discipline", "04"],
  ["Infrastructure", "Systems that move economies", "05"],
] as const)("switches to %s", async (name, title, metric) => {
  const user = userEvent.setup();
  render(<InvestmentExplorer />);
  await user.click(screen.getByRole("button", { name }));
  expect(screen.getByRole("button", { name })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("heading", { name: title })).toBeVisible();
  expect(screen.getByText(metric)).toBeVisible();
});
```

- [ ] **Step 2: Run the explorer tests**

Run: `npm test -- app/components/investment-explorer.test.tsx`

Expected: all explorer tests PASS because the component already renders the strategy collection dynamically.

- [ ] **Step 3: Commit the explorer coverage**

```bash
git add app/components/investment-explorer.test.tsx
git commit -m "test: cover expanded investment explorer"
```

### Task 4: Add the Three Editorial Sections

**Files:**
- Create: `app/page.test.tsx`
- Modify: `app/page.tsx`
- Test: `app/page.test.tsx`

**Interfaces:**
- Consumes: `opportunityFocus`, `investmentProcess`, `perspectiveFeature`, and `perspectiveLinks` from Task 1.
- Consumes: four public image paths from Task 2.
- Produces: sections headed `Opportunities in focus`, `How we invest`, and `Perspective across markets`.

- [ ] **Step 1: Write a failing page-structure test**

Render `Home` and assert the new section headings, four image alt strings, and the semantic targets `#approach` and `#insights` exist exactly once.

```tsx
expect(screen.getByRole("heading", { name: /Opportunities in focus/i })).toBeVisible();
expect(screen.getByRole("heading", { name: /How we invest/i })).toBeVisible();
expect(screen.getByRole("heading", { name: /Perspective across markets/i })).toBeVisible();
expect(screen.getByAltText("Coastal mixed-use district with contemporary architecture")).toBeVisible();
expect(screen.getByAltText("Operators collaborating inside an advanced manufacturing facility")).toBeVisible();
expect(screen.getByAltText("Investment researchers reviewing market information")).toBeVisible();
expect(screen.getByAltText("Modern energy and water infrastructure in a coastal landscape")).toBeVisible();
```

- [ ] **Step 2: Run the page test and confirm it fails**

Run: `npm test -- app/page.test.tsx`

Expected: FAIL because the new section headings and images are absent.

- [ ] **Step 3: Implement Opportunities in Focus**

Insert the section after the benefit pillars. Render the three `opportunityFocus` items in an asymmetric gallery, with each caption outside its image. The first item receives a featured modifier class for the wider placement.

- [ ] **Step 4: Implement How We Invest**

Insert the section after the existing story section. Move `id="approach"` from the market strip to this section. Render the four named actions as open editorial columns.

- [ ] **Step 5: Implement Perspectives**

Insert the section after the market strip and before the footer. Move `id="insights"` from the story media wrapper to this section. Render the infrastructure image, feature copy, and two insight links.

- [ ] **Step 6: Run the page and full unit tests**

Run: `npm test`

Expected: page test and all existing tests PASS.

- [ ] **Step 7: Commit the section markup**

```bash
git add app/page.tsx app/page.test.tsx
git commit -m "feat: extend Azure Waves editorial story"
```

### Task 5: Style and Verify the Extended Page

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: semantic class names added in Task 4.
- Produces: desktop, tablet, and mobile layouts for the three new sections.

- [ ] **Step 1: Add desktop section styling**

Create distinct layout families:

- `.focus-section`: vertical heading plus asymmetric image gallery.
- `.process-section`: stone editorial band with four open columns.
- `.perspectives-section`: image-led split composition with links below the copy.

Reuse existing CSS variables, border colors, radii, and typography. Do not introduce a new accent color or a third-party styling dependency.

- [ ] **Step 2: Add tablet behavior**

At `max-width: 1024px`, make the feature image span both gallery columns, change process actions to a two-by-two grid, and keep perspectives balanced in two columns.

- [ ] **Step 3: Add mobile behavior**

At `max-width: 760px`, collapse all new layouts to one column, use full-width media, stack process items with sparse dividers, and place the perspectives image before its copy.

- [ ] **Step 4: Run automated verification**

Run: `npm test && npm run lint && npm run build && git diff --check`

Expected: all tests PASS, ESLint exits cleanly, production build succeeds, and no whitespace errors are reported.

- [ ] **Step 5: Verify in the live browser**

Inspect the page at desktop, tablet, and 320px widths. Confirm:

- All six explorer tabs work.
- All four new images load.
- `Approach` reaches How We Invest.
- `Insights` reaches Perspectives.
- No section causes horizontal overflow.
- The browser console has no errors.
- The copy contains no em-dash characters and no unsupported financial claims.

- [ ] **Step 6: Commit the responsive presentation**

```bash
git add app/globals.css
git commit -m "style: complete Azure Waves page extension"
```

- [ ] **Step 7: Confirm repository state**

Run: `git status --short && git log -6 --oneline`

Expected: clean worktree with the page-extension commits at the top of `main`.
