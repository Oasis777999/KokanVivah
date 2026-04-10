# Design Brief

## Tone & Aesthetic
Refined, warm, trustworthy matchmaking service. Editorial sophistication with personal warmth, NOT clinical dating app algorithm.

## Color Palette
| Use | OKLCH (Light) | OKLCH (Dark) | Purpose |
|-----|---|---|---|
| Background | 0.98 0.02 73 | 0.15 0.02 35 | Warm cream base |
| Primary | 0.55 0.15 31 | 0.68 0.12 25 | Terracotta/rust CTAs, active states |
| Secondary | 0.92 0.08 65 | 0.28 0.04 55 | Subtle backgrounds, hover |
| Accent | 0.6 0.12 15 | 0.7 0.1 12 | Warm rose highlights |
| Muted | 0.88 0.04 70 | 0.28 0.04 55 | Disabled, inactive text |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Error states |

## Typography
| Layer | Font | Weight | Size | Usage |
|-------|------|--------|------|-------|
| Display | Fraunces (serif) | 600–700 | 2.5–3rem | Hero, section headers, profile names |
| Body | Nunito (humanist) | 400–600 | 1rem, 0.875rem | Body copy, profile bios, form labels |
| Mono | Geist Mono | 400–500 | 0.875rem | Code, technical elements |

## Shape Language
- Border radius: generous (1rem) for cards, softer feel
- Spacing: balanced 1rem/1.5rem/2rem grid for breathing room
- Shadows: warm, subtle (`shadow-warm` 0 4px 12px), elevated lift for modals (`shadow-elevated`)

## Structural Zones
| Zone | Treatment | Details |
|------|-----------|---------|
| Header | Warm cream + soft terracotta border-b | Navigation links, logo, responsive hamburger |
| Hero | Warm background gradient hint, serif headline | Bureau description, CTA to browse |
| Profile Grid | Card-based, soft shadows | Photo priority, name/age/religion/location, hover lift |
| Sidebar Filters | Muted background, checkbox controls | Gender, age range, religion, location filters |
| Detail Page | Large photo, expanded bio, contact CTA | Terracotta button, back navigation |
| Footer | Muted terracotta background, light text | Contact info, social links, copyright |

## Component Patterns
- **Profile Card:** photo → name (serif) → metadata (muted) → hover lift + subtle glow
- **Filter Button:** Checked = primary, unchecked = secondary, focus ring = warm terracotta
- **CTA:** Terracotta background, white text, rounded corners, smooth hover scale
- **Header Nav:** Responsive; mobile hamburger with slide animation, desktop horizontal layout

## Motion & Interaction
- Hover: `transition-smooth` (0.3s) with subtle lift (transform scale)
- Entrance: `fade-in` for cards, `slide-up` for detail page
- Active states: terracotta highlight + underline on nav links
- Disabled: muted text + reduced opacity

## Constraints
- Max width: 1400px (container 2xl)
- Padding: 2rem on sides (container padding)
- Contrast: minimum AA+ (L diff ≥0.7 between fg/bg)
- No generic gradients; warm tones only, used sparingly for emphasis

## Signature Detail
Serif typography (Fraunces) for profile names creates editorial, human-centered feel versus clinical dating app aesthetic. Warm shadows tied to terracotta primary create cohesive, warm tactile surface language.
