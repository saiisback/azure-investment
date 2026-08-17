# Azure Waves Page Extension Design

## Objective

Extend the existing Azure Waves Investments landing page with three substantial editorial sections, four original photographs, and a broader six-area investment explorer. The extension must make the page feel more complete while preserving the approved hero, brand treatment, typography, navigation labels, color palette, and overall reference-inspired composition.

## Design Read

This is a premium investment landing page for prospective investors and business partners. Its visual language is restrained, editorial, and trust-led. The implementation will continue using native CSS within the existing Next.js application.

- Design variance: 7
- Motion intensity: 3
- Visual density: 3
- Theme: warm ivory page surface on a charcoal canvas
- Accent: Azure red only
- Shape system: softly rounded media and feature surfaces, pill-shaped buttons

## Scope

### Expanded Investment Explorer

The existing interactive explorer will grow from four to six investment areas:

1. Real Estate
2. Private Companies
3. Public Markets
4. Private Credit
5. Infrastructure
6. Strategic Opportunities

Every area will have a concise eyebrow, title, description, display mark, and metric label. The content will describe investment posture without invented performance figures, assets-under-management totals, or return claims. Existing explorer keyboard and pointer interaction must continue to work.

### New Section: Opportunities in Focus

This section will sit after the investment explorer and benefit pillars. It will use an asymmetric editorial gallery rather than three equal cards.

- A large landscape image will represent real estate.
- A portrait image will represent private companies.
- A smaller landscape image will represent public markets.
- Captions will sit below images, never over them.
- The section headline will be stacked above the gallery with a short supporting sentence.

The gallery will reinforce the investment breadth already introduced by the explorer without repeating its full descriptions.

### New Section: How We Invest

This section will sit after the existing conviction story. It will explain the decision process through four named actions:

- Originate
- Test
- Commit
- Steward

The actions will be arranged as an open editorial sequence with restrained dividers, not boxed cards and not generic numbered steps. Each action receives one short sentence. The section will reuse the current warm stone surface and Azure red accent without adding another image.

The existing `Approach` navigation link will target this section. The current market strip remains immediately below it as a compact transition.

### New Section: Perspectives

This section will sit between the market strip and the footer. It will pair one wide infrastructure photograph with a concise editorial insight and two functional article-style links.

- The image will show modern infrastructure or energy assets in a credible real-world setting.
- The copy will discuss connected opportunity across property, enterprise, markets, credit, and infrastructure.
- Insight links will use practical titles and generic non-dated labels so the page does not imply fabricated publications.
- The existing `Insights` navigation link will target this section.

## New Image Set

Four original images will be generated with the built-in image generation workflow and saved under `public/images/`:

1. `azure-focus-real-estate.png`: premium coastal mixed-use development, wide landscape framing.
2. `azure-focus-private-company.png`: founder-led industrial or advanced manufacturing company, portrait framing.
3. `azure-focus-public-markets.png`: investment research team in a contemporary workspace, landscape framing, no readable financial data.
4. `azure-perspectives-infrastructure.png`: modern energy, transport, or water infrastructure, wide cinematic framing.

All images must be photorealistic, naturally lit, free of logos, free of text, and visually compatible with the existing warm coastal photography. People must appear candid rather than posed. The files must be copied into the repository before the page references them.

## Page Order

1. Hero
2. Investment explorer and benefit pillars
3. Opportunities in Focus
4. Conviction story and proof points
5. How We Invest
6. Connected markets strip
7. Perspectives
8. Footer

## Content and Interaction Rules

- Preserve the current navigation labels: About, Investments, Approach, Insights, Contact.
- Preserve the existing section IDs where possible. Move `approach` and `insights` to their new semantic sections.
- Do not add fabricated financial performance, deal counts, AUM, testimonials, partner logos, or named portfolio companies.
- Avoid duplicate contact calls to action.
- Use concise editorial copy with no em-dash characters.
- Do not add scroll cues, decorative status dots, photo-credit decoration, image-overlay labels, or generic equal-card rows.
- Motion stays limited to existing hover transitions. No new animation dependency is required.

## Responsive Behavior

### Desktop

- The opportunity gallery uses an asymmetric multi-column grid with varied image heights.
- The process actions read as a single horizontal sequence.
- Perspectives uses a wide image and adjacent text composition.

### Tablet

- The opportunity gallery becomes a two-column layout with the large real-estate feature spanning the full width.
- The process becomes a two-by-two grid.
- Perspectives retains a balanced split until space becomes constrained.

### Mobile

- Every new section collapses to one column.
- Gallery images keep intentional aspect ratios and full-width captions.
- Process actions stack with one divider between items.
- Perspectives places the image before the copy.
- No horizontal overflow is permitted at 320px.

## Accessibility and Performance

- Every generated image receives concise, meaningful alternative text.
- Section headings use a logical heading hierarchy.
- Links retain visible focus styles and sufficient contrast.
- `next/image` reserves image dimensions and supplies responsive `sizes` values.
- Only the hero remains priority-loaded. All new below-the-fold images use normal lazy loading.

## Testing and Verification

- Extend the investment content model tests to assert all six unique investment areas.
- Extend explorer interaction tests to cover the two new categories.
- Run the full Vitest suite, ESLint, production build, and `git diff --check`.
- Inspect the live page at desktop, tablet, and 320px mobile widths.
- Verify all four new images load, nav anchors target the intended sections, the explorer changes state correctly, and there is no horizontal overflow.
- Confirm the browser console has no errors.

## Out of Scope

- Additional routes, CMS integration, forms, analytics, authentication, deployment, and real portfolio data.
- Changes to the Azure Waves logo or the approved hero composition.
- New animation libraries or scroll-driven effects.
