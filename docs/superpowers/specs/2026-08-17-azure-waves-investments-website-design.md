# Azure Waves Investments Website Design

## Objective

Create a premium, responsive marketing website for Azure Waves Investments LLC. The page will closely adapt the composition, hierarchy, and pacing of the supplied insurance-site reference while replacing its content and imagery with an original investment-focused brand experience.

The site presents Azure Waves as a diversified investment group active in real estate, private companies, public markets, and selected strategic opportunities. Its primary purpose is to establish credibility and invite qualified visitors to explore the firm's investment approach.

## Visual Direction

The approved direction is an exact-layout adaptation with Azure branding:

- Preserve the reference's dark outer canvas, framed white page, cinematic hero proportions, centered editorial headings, large category panel, three benefit cards, story-and-statistics composition, image collage, and partner strip.
- Use charcoal, warm ivory, muted stone, and restrained Azure red accents drawn from the supplied logo.
- Keep the visual density low, spacing generous, and typography editorial rather than dashboard-like.
- Use the existing `public/logo.png` as the brand source. Present it at a readable size and avoid modifying the supplied file.
- Generate new, original photographic assets. Do not reuse or imitate the people, scene, logos, or copyrighted imagery from the reference.

## Page Structure

### 1. Outer Brand Canvas

A charcoal page background frames a large warm-white website surface. The Azure Waves logo appears above the framed site on larger screens, echoing the presentation style of the reference. On mobile, the frame becomes edge-to-edge to preserve usable space.

### 2. Hero and Navigation

The hero occupies most of the first framed viewport and uses an original cinematic investment image. The image should suggest a broad, global investment outlook without becoming a literal collage of charts or buildings.

Navigation contains About, Investments, Approach, Insights, and Contact. The primary action is “Explore Opportunities.” The hero headline is “Building Value Across Every Horizon,” supported by concise copy about disciplined capital and durable growth. A subtle scroll cue and restrained image treatment mirror the reference's composition.

### 3. Investment Category Panel

A centered editorial heading introduces the firm's range of investment strategies. The interactive panel includes:

- Real Estate
- Private Companies
- Public Markets
- Strategic Opportunities

Selecting a category updates its summary, supporting statement, and a headline metric. The initial active category is Real Estate. The interaction is client-side, keyboard accessible, and does not require a backend.

### 4. Value Pillars

Three compact benefit cards sit beneath the category panel:

- Disciplined Strategy
- Diversified Exposure
- Long-Term Alignment

Each card includes a simple code-native icon and one short explanatory sentence.

### 5. Editorial Brand Story

A small Azure Waves brand marker leads into the statement “Investing with conviction, today and for generations.” The section follows the reference's asymmetric editorial layout: large proof points and capabilities on the left, with original generated photography on the right.

Proof points should communicate portfolio breadth and investment experience without inventing regulated performance claims. Where precise corporate figures are unavailable, use clearly non-performance-based language or neutral operating statistics rather than fabricated returns or assets under management.

### 6. Network Strip and Footer

The reference's partner-logo row becomes a sector/network strip naming representative areas such as Property, Growth Equity, Listed Markets, Infrastructure, and Strategic Capital. These are text marks, not third-party logos or claims of affiliation.

The footer remains compact and premium, containing navigation, a contact prompt, the legal company name, and a general investment-risk disclaimer.

## Imagery

Generate original project-bound imagery before implementation, following an image-first workflow:

1. A wide cinematic hero image with room for headline placement.
2. A wide editorial image for the company-story section.
3. A narrow complementary detail image for the story collage.

The visual world should feel credible, contemporary, and human: refined architecture, thoughtful leadership, subtle coastal light, authentic materials, and understated wealth. Avoid handshakes, generic stock charts, visible logos, watermarks, text baked into images, cryptocurrency motifs, and exaggerated luxury.

## Interaction and Motion

- Category tabs update content without navigation or reload.
- Navigation links scroll to matching sections.
- Buttons have clear hover and focus states.
- Sections may use restrained reveal motion and subtle image scale changes.
- Respect `prefers-reduced-motion` and keep the first screen readable without waiting for animation.

## Responsive Behavior

- Desktop retains the framed reference composition and asymmetric story layout.
- Tablet simplifies the navigation and reduces outer margins while retaining the category panel's visual hierarchy.
- Mobile uses an accessible menu, stacks category content, converts the story collage to a single-column sequence, and removes decorative elements that compromise readability.
- The page must avoid horizontal overflow from 320px upward.

## Technical Approach

- Continue using the existing Next.js 16 App Router project and Tailwind CSS 4 setup.
- Follow the locally installed Next.js 16 documentation before implementation because this project declares version-specific agent rules.
- Keep static content in focused data structures and isolate the interactive category panel and mobile navigation in small client components.
- Use `next/image` for generated raster assets and `next/font` for typography.
- Avoid adding a component library or animation dependency for this single-page build; use CSS transitions and minimal React state.

## Accessibility and Quality

- Use semantic landmarks and heading order.
- Provide descriptive image alt text and sufficient color contrast.
- Support keyboard navigation and visible focus treatment.
- Use buttons for state-changing category controls and anchors for navigation.
- Verify the desktop and mobile layouts in a real browser.
- Run ESLint and a production build before completion.

## Scope Boundaries

Included:

- One complete responsive landing page.
- Original generated photography stored inside the project.
- Functional navigation, mobile menu, category selector, and calls to action.
- Metadata and polished responsive styling.

Excluded from this first version:

- Investor authentication or portal features.
- Live portfolio data, financial feeds, CMS integration, or form submission backend.
- Claims about returns, assets under management, partners, or regulatory status that were not provided by the user.
- Additional inner pages.

## Acceptance Criteria

- The implemented page is immediately recognizable as an Azure-branded adaptation of the supplied layout.
- All insurance-specific language and imagery are replaced with diversified-investment content.
- Original imagery is generated and committed to the project.
- The page works across desktop and mobile without overflow or broken controls.
- Navigation, category controls, and primary calls to action are functional.
- ESLint and the Next.js production build pass.
