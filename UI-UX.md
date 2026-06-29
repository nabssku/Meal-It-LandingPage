# MEALIT UI/UX Design System

This document outlines the design system, color palette, typography hierarchy, responsive guidelines, micro-interactions, and SEO conventions for the **MEALIT** brand. Use this document as a single source of truth for UI/UX consistency across all landing pages and applications.

---

## 1. Brand Identity & Colors

MEALIT focuses on bridging health-conscious dining with budget optimization. The design utilizes a fresh, vibrant, and clean aesthetic with deep greens (growth, health, nutrition) and warm oranges (appetite, economy, energy) set against a soft light-blue surface.

### Tailwind CSS v4 Theme Mapping

We map these colors as custom properties in our css entry point (`globals.css`) under the `@theme` directive:

| Token Name | Hex Code | Brand Context |
| :--- | :--- | :--- |
| `--color-primary` | `#006e2f` | Deep Green - Main branding, primary buttons |
| `--color-primary-container` | `#22c55e` | Vibrant Green - Active states, icons |
| `--color-secondary` | `#9d4300` | Deep Orange - Call-to-actions, savings highlights |
| `--color-secondary-container` | `#fd761a` | Bright Orange - Interactive accents |
| `--color-tertiary` | `#006591` | Deep Blue - Accents, information boxes |
| `--color-tertiary-container` | `#36b6fb` | Sky Blue - Secondary highlights, badge backdrops |
| `--color-background` / `--color-surface` | `#f8f9ff` | Pale Blue-White - Main page background |
| `--color-on-surface` | `#0b1c30` | Dark Navy - High-contrast text |
| `--color-on-surface-variant` | `#3d4a3d` | Muted Dark Green-Grey - Secondary text |
| `--color-surface-container-low` | `#eff4ff` | Very Light Blue-Grey - Section background contrasts |
| `--color-surface-container-lowest` | `#ffffff` | Pure White - Cards, headers, navigation blocks |
| `--color-inverse-surface` | `#213145` | Dark slate - Footer background, mobile drawer |
| `--color-outline-variant` | `#bccbb9` | Soft grey-green - Divider borders |

---

## 2. Typography (Plus Jakarta Sans)

Typography is modern, geometric, and clean. All textual elements use `Plus Jakarta Sans` as the primary font family.

| Class Name | Font Size | Line Height | Font Weight | Usage / Target Elements |
| :--- | :--- | :--- | :--- | :--- |
| `text-display-lg` | `48px` | `1.1` | `800` (Extra Bold) | Hero titles (H1), main banners |
| `text-headline-lg` | `32px` | `1.2` | `700` (Bold) | Section headers (H2), main impact numbers |
| `text-headline-md` | `24px` | `1.3` | `700` (Bold) | Card titles (H3, H4) |
| `text-body-lg` | `18px` | `1.6` | `400` (Regular) | Intro paragraphs, feature descriptions |
| `text-body-md` | `16px` | `1.6` | `400` (Regular) | Body text, list descriptions, FAQ answers |
| `text-label-md` | `14px` | `1.4` | `600` (Semi Bold) | Button text, tag badges, small metadata |
| `text-label-sm` | `12px` | `1.4` | `500` (Medium) | Subtitle/caption, copyright text, small tags |

---

## 3. Spacing & Grid System

Consistent spacing maintains layout rhythm. We use standard margins:

- **Page Edge Padding**: `20px` (mobile margin) | `24px` to `48px` (tablet & desktop)
- **Container Max-Width**: `1280px` (centered using `mx-auto`)
- **Spacing Scale**:
  - `xs`/`base` = `4px`
  - `sm` = `8px`
  - `md` = `16px`
  - `lg` = `24px`
  - `xl` = `32px`
  - `2xl` = `48px`

---

## 4. Visual Styles & Layout Utilities

### Shadows & Cards
- **Soft Shadow**: `box-shadow: 0 20px 40px -15px rgba(0, 110, 47, 0.08);`
  Used on primary cards and dashboard previews.
- **Glass Card**:
  `background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.3);`
  Used for header overlays and content block accents.
- **Hero Gradient Backdrop**:
  `radial-gradient(circle at top right, rgba(34, 197, 94, 0.05), transparent 40%), radial-gradient(circle at bottom left, rgba(253, 118, 26, 0.05), transparent 40%)`

### Borders
- Standard borders use `border-outline-variant` or `border-surface-container-high` for soft dividers.
- Rounding rules:
  - Standard components: `rounded-lg` (`8px`) or `rounded-xl` (`12px`)
  - Accent cards and sections: `rounded-2xl` (`20px`) up to `rounded-[40px]`
  - Interactive pill buttons: `rounded-full` (`9999px`)

---

## 5. Micro-Interactions & Motion

A premium site feels alive and responsive. We enforce the following transitions:

1. **Button Clicks**:
   - Shrink slightly on press: `active:scale-95`
   - Transition duration: `transition-all duration-200`
   - Brightness change on hover: `hover:brightness-110` or opacity shifts.
2. **Card Hover Elevation**:
   - Translate vertically on hover: `group-hover:-translate-y-2` or `hover:-translate-y-2`
   - Duration: `transition-transform duration-300`
3. **Hero Image Float**:
   - A soft, continuous vertical animation simulating a floating state using custom CSS keyframes.
4. **Header Scroll Blur**:
   - Transparent default layout transitions to a blurred background (`backdrop-blur-md`) with a solid container container fill upon scroll.
5. **Interactive Accordion**:
   - FAQ answers smoothly expand/collapse on user click, with indicators rotating `180deg`.

---

## 6. Responsive Guidelines (Mobile First)

1. **Navigation**:
   - Desktop layout features a clean horizontal header.
   - Mobile layout relies on a sticky top bar and a floating bottom navigation panel featuring core actions (Home, Planner, Market, Profile).
2. **Grids**:
   - Grid configurations shift from `grid-cols-1` (Mobile) to `md:grid-cols-2` or `lg:grid-cols-3` / `lg:grid-cols-12` (Bento layout).
3. **Typography**:
   - Title text sizes scale down on mobile (`display-lg` to standard `headline-lg` sizes on smaller viewports) to avoid text truncation or word wraps.

---

## 7. SEO & OpenGraph Standards

Every page must contain unique, descriptive, and localized metadata.

- **Global Config**:
  - Site Title: `MEALIT - Makan Sehat, Budget Tetap Irit`
  - Meta Description: `Smart meal planning for busy professionals and students. Optimize your nutrition and budget with our AI-powered planner.`
  - OpenGraph / Twitter Cards: Include image previews, locale (`id_ID` or `en_US`), and site name.
- **Page Override**:
  - About Us: `About Us | MEALIT` (Story, Values, Impact)
  - Help & FAQ: `Help & FAQ | MEALIT` (Support resources and FAQs)
