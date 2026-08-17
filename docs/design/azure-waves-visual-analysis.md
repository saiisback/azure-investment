# Azure Waves Visual Analysis

## Source Images

- `references/azure-hero-section.png`: hero, navigation, outer presentation frame, image positioning, and primary headline scale.
- `references/azure-investments-section.png`: centered section heading, three-zone strategy selector, and open value-pillar row.
- `references/azure-story-section.png`: brand statement, proof-point typography, 38/62 editorial split, image collage, sector rail, and compact footer.

The generated story reference rendered “generations” incorrectly. The implementation must use the approved text “Investing with conviction, today and for generations.” as live HTML. No generated UI text is shipped as an image.

## Color Tokens

- Outer canvas and footer: `#171614`.
- Soft charcoal surfaces: `#24211f`.
- Primary warm ivory page: `#f4f0e8`.
- Elevated paper: `#fbf9f4`.
- Investment panel: `#e2ded5`.
- Rules and inactive dividers: `#b8b1a5` at 55% opacity.
- Secondary text: `#6e6a62`.
- Azure accent: `#d71920`.
- Hero copy: `#fbf9f4`.
- Hero shade: a left-to-right transparent veil plus a bottom gradient ending at `rgba(10, 10, 9, 0.72)`.

Red is reserved for active rules, tiny arrows, the brand underline, and focus treatment. It is not a section background or large button fill.

## Typography Scale

- Interface family: Geist, regular 400 and medium 500.
- Editorial family: Cormorant Garamond, regular and italic 400/500.
- Eyebrows: 12px, 0.22em tracking, uppercase, 1.3 line height.
- Navigation: 13px, 500 weight.
- Hero display: `clamp(3.4rem, 6.2vw, 6.4rem)`, 0.88 line height, -0.045em tracking, Cormorant Garamond.
- Hero support: 16px, 1.5 line height, maximum 500px.
- Primary section display: `clamp(3rem, 5vw, 5.4rem)`, 0.94 line height, -0.035em tracking.
- Investment narrative title: `clamp(2.1rem, 3vw, 3.6rem)`, 0.98 line height.
- Investment metric: `clamp(6rem, 10vw, 10.5rem)`, 0.78 line height, editorial serif.
- Story proof value: `clamp(2.6rem, 4vw, 4.6rem)`, 0.9 line height.
- Body: 16px, 1.55 line height.
- Fine print: 12px, 1.55 line height.

The hierarchy relies on serif scale against quiet sans-serif copy. Headings use no synthetic bold weight.

## Desktop Grid and Spacing

- Maximum framed-site width: 1320px.
- Outer canvas horizontal padding: 5vw with a 32px minimum above 760px.
- Outer brand block: 300px wide, 112px tall, centered, with the logo on warm ivory so the black wordmark remains legible.
- Site frame: warm ivory, 28px radius, 12px inset padding around the hero only.
- Section content gutter: `clamp(32px, 6vw, 92px)`.
- Major section vertical padding: `clamp(96px, 11vw, 160px)`.
- Section heading to primary component: 64px.
- Repeated small gap: 16px.
- Repeated medium gap: 28px.
- Repeated large gap: 48px.

Spacing remains generous. No section adds a second rounded wrapper around already framed content.

## Hero Composition

- Hero media ratio: 16:9 on desktop, minimum height 620px, maximum height 820px.
- Hero radius: 20px.
- Navigation sits 32px from top and 42px from each side.
- Internal brand width: 170px on a small warm-ivory plate for contrast.
- Primary copy occupies the lower-right 57% and sits 56px from right and 52px from bottom.
- The headline uses at most three lines at desktop widths and two lines near 1440px.
- Scroll cue sits lower-left and remains subordinate to the CTA.
- The image focal architecture stays left/center; the right/bottom receives a dark veil for live white copy.

## Investment Panel Composition

- Section heading max width: 820px, centered.
- Strategy panel uses columns `0.78fr 1.25fr 0.72fr` and a minimum height of 360px.
- Panel radius: 18px; no shadow.
- Each zone uses 42px padding and a single 1px divider between zones.
- Selector buttons are full-width, left-aligned, 18px, and separated by 1px rules.
- Active selector uses a 3px red left rule and darker text.
- Narrative keeps the eyebrow above a serif title, followed by one paragraph no wider than 440px.
- Metric aligns to the bottom-left of its zone, with a small arrow at top-right.
- Value pillars form three equal open columns below the panel, separated by vertical rules rather than card fills.

## Story and Sector Composition

- Story heading max width: 960px, centered, with its second clause italic.
- Main story grid: `0.62fr 1.38fr`, gap 64px.
- Proof area uses one full-width lead item followed by two equal items.
- Media collage: `1fr 0.28fr`, gap 12px; main image 4:3, detail image 2:3; both use 14px radius.
- Image treatment is natural warm daylight without heavy overlays.
- Sector rail uses a top red-tinted hairline, centered uppercase label, and five evenly distributed text marks.
- Footer is charcoal, uses a two-column CTA row, and places legal copy beneath a 1px translucent divider.

## Radius, Border, and Icon Rules

- Outer frame radius: 28px.
- Hero radius: 20px.
- Strategy panel radius: 18px.
- Image radius: 14px.
- Buttons: 999px only for the primary light CTA; text links stay unboxed.
- Standard rule: 1px `rgba(23, 22, 20, 0.16)`.
- Active rule: 2–3px `#d71920`.
- Icons are 28px inline SVGs with 1.5px strokes, rounded caps, no filled circular container.
- Shadows are omitted; depth comes from image tone, spacing, and color fields.

## Responsive Translation

- At 1024px: outer gutters reduce to 24px; story grid becomes `0.8fr 1.2fr`; investment zones remain three columns with a smaller metric.
- At 760px: outer brand disappears, frame becomes edge-to-edge with zero radius, desktop navigation becomes a disclosure menu, and hero min-height becomes 680px.
- At 760px: strategy panel stacks into selector, narrative, and metric rows; internal dividers switch to horizontal.
- At 760px: story becomes one column while the image collage remains `1fr 0.28fr`.
- At 420px: horizontal gutters become 20px, detail image is removed, proof points stack, and hero type tops out at 4rem.
- At every breakpoint: minimum tap target is 44px and horizontal overflow is forbidden.

## Details Intentionally Omitted

- No third-party partner logos or implied affiliations.
- No AUM, performance, or return claims.
- No dashboard charts, portfolio tickers, or market feeds.
- No decorative pills, fake status indicators, gradients, or glass effects.
- No hero cards, testimonial carousel, or nested container system.
- No copied people, landscape, or brand elements from the supplied reference.

The four signature components are the massive image-first hero, the horizontal strategy selector, the off-grid editorial story collage, and the text-only sector rail. Motion is limited to subtle staggered reveal and gentle image drift, both disabled for reduced-motion users.
