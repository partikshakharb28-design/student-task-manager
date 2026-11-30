---
name: Academic Task Studio
colors:
  surface: '#0f131d'
  surface-dim: '#0f131d'
  surface-bright: '#353944'
  surface-container-lowest: '#0a0e18'
  surface-container-low: '#171b26'
  surface-container: '#1c1f2a'
  surface-container-high: '#262a35'
  surface-container-highest: '#313540'
  on-surface: '#dfe2f1'
  on-surface-variant: '#ccc3d8'
  inverse-surface: '#dfe2f1'
  inverse-on-surface: '#2c303b'
  outline: '#958da1'
  outline-variant: '#4a4455'
  surface-tint: '#d2bbff'
  primary: '#d2bbff'
  on-primary: '#3f008e'
  primary-container: '#7c3aed'
  on-primary-container: '#ede0ff'
  inverse-primary: '#732ee4'
  secondary: '#c0c1ff'
  on-secondary: '#1000a9'
  secondary-container: '#3131c0'
  on-secondary-container: '#b0b2ff'
  tertiary: '#d0bcff'
  on-tertiary: '#3c0091'
  tertiary-container: '#7645e0'
  on-tertiary-container: '#ece1ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#eaddff'
  primary-fixed-dim: '#d2bbff'
  on-primary-fixed: '#25005a'
  on-primary-fixed-variant: '#5a00c6'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#0f131d'
  on-background: '#dfe2f1'
  surface-variant: '#313540'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 3rem
    fontWeight: '700'
    lineHeight: '1.15'
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.25rem
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.75rem
    fontWeight: '700'
    lineHeight: '1.25'
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.125rem
    fontWeight: '600'
    lineHeight: '1.45'
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Manrope
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: '1.55'
  body-sm:
    fontFamily: Manrope
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.875rem
    fontWeight: '600'
    lineHeight: '1.25'
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.6875rem
    fontWeight: '700'
    lineHeight: '1.15'
    letterSpacing: 0.04em
  code:
    fontFamily: monospace
    fontSize: 0.8125rem
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes a high-focus, intellectually stimulating environment engineered for higher education and advanced student productivity. Balancing technical rigor with refined executive polish, the interface evokes focus, clarity, mastery, and momentum. It moves far beyond playful gamification to present scholarly activity with the serious, elegant utility of a professional workstation.

The aesthetic fuses crisp modern minimalism with luminous technical depth. Deep, nocturnal canvas layers minimize cognitive fatigue during extended study and late-night research sessions, while deliberate electric violet and indigo accents direct cognitive bandwidth to pressing deadlines, primary workflows, and contextual progression. Structural precision is paramount: hair-thin translucent slate borders, disciplined tabular alignment, and deliberate typographic rhythm construct an intuitive spatial architecture that scales across lecture review, project synthesis, and semester tracking.

## Colors

The palette is engineered specifically for deep-mode academic work, emphasizing high legibility, strict contrast boundaries, and chromatic hierarchy.

### Canvas & Surface Hierarchy
- **Base Canvas (`#0B0F19`):** Ground-level environment for the overall viewport and global navigation background.
- **Surface Elevation 1 (`#111827`):** Base container backdrop for primary cards, sidebars, and structural content panes.
- **Surface Elevation 2 (`#1E293B`):** Hover states, nested panels, secondary toolbars, and input field backgrounds.
- **Borders & Dividers:** Subtle, structural boundaries rendered via `#1E293B` or semi-transparent slate (`rgba(148, 163, 184, 0.08)` to `rgba(255, 255, 255, 0.06)`).

### Accents & Illumination
- **Primary Violet (`#7C3AED`):** Used for focal action drivers, primary key actions, active tab indicators, and progress high points.
- **Secondary Indigo (`#6366F1`):** Supports structural interactive elements, sub-navigation anchors, and multi-track tags.
- **Luminous Violet Highlight (`#8B5CF6`):** Reserved for subtle text links, active icon strokes, hover highlights, and luminous button borders.
- **Accent Tints:** Controlled background washes (`rgba(124, 58, 237, 0.12)`) establish active selection without compromising foreground readability.

### Semantic Priorities & Statuses
- **Urgent / High Priority:** Rose (`#F43F5E`) on deep crimson tint (`rgba(244, 63, 94, 0.12)`).
- **Medium Priority:** Warm Amber (`#F59E0B`) on dark amber tint (`rgba(245, 158, 11, 0.12)`).
- **Low / Routine Priority:** Slate / Cyan Blue (`#38BDF8`) on muted blue tint (`rgba(56, 189, 248, 0.10)`).
- **Completed / Verified:** Emerald (`#10B981`) on forest tint (`rgba(16, 185, 129, 0.12)`).

## Typography

The typography engine is constructed around two distinct sans-serif voices: `Plus Jakarta Sans` delivers crisp, contemporary structure for titles, headers, and UI signposts, while `Manrope` governs readable, fatigue-free body consumption.

### Type Application Rules
- **Headlines (`Plus Jakarta Sans`):** Characterized by tight geometric letterforms and slight negative tracking (`-0.02em` to `-0.01em`). Always reserve weights `600` and `700` for titles and card headers to immediately establish cognitive entry points.
- **Body Copy (`Manrope`):** Optimized for dense syllabi, course assignment outlines, and multi-paragraph notes. Set at a balanced `1.55` line height to ensure maximum readability under deep dark backgrounds without optical crowding.
- **Labels & Micro-copy:** Rendered with uppercase or title-case `Plus Jakarta Sans` at weights `600` to `700` with open letter spacing (`0.01em` to `0.04em`) to maintain sharp legibility at sub-12px sizes across tags and status markers.

## Layout & Spacing

The layout is built on an adaptive 12-column grid anchored by a persistent desktop productivity shell: a compact, vertical utility rail or sidebar (72px collapsed, 260px expanded), paired with an open-stage work area.

### Grid & Layout Rules
- **Desktop (1024px+):** Fluid 12-column system, utilizing `margin: 2rem` and `gutter: 1.5rem`. Primary tasks, calendar matrices, and Kanban sprints expand across multi-column modular spans (e.g., 8-column primary workboard, 4-column timeline & inspector).
- **Tablet (768px - 1023px):** Collapses to an 8-column layout. The secondary panel retreats into an overlay drawer or stacks below the primary task view.
- **Mobile (<768px):** Single-column stack with dynamic safe area offsets. Canvas margin tightens to `1rem` and gutter adjusts to `1rem`. Secondary panels transition to full-screen or bottom-sheet modalities.

### Spatial Rhythm
Internal element spacing adheres strictly to an 8pt base scale (`space-xs` through `space-xl`). Card internal padding scales from `1rem` on compact metadata clusters to `1.5rem` on detailed academic assignment modules.

## Elevation & Depth

Spatial layering relies on low-light tonal stratification combined with razor-thin luminous contours rather than heavy dropped shadows. This keeps the interface pristine, scientific, and glare-free.

### Tiered Surfaces
- **Level 0 (Canvas Base):** Solid `#0B0F19`. Zero shadow, total absorption.
- **Level 1 (Card & Module Foundation):** Solid `#111827` overlaid with a 1px boundary of `rgba(255, 255, 255, 0.05)` or `#1E293B`. Provides structure without harshness.
- **Level 2 (Interactive & Hovered States):** `#1E293B` backed by an ultra-diffuse ambient glow: `0 8px 24px -4px rgba(0, 0, 0, 0.45)`.
- **Level 3 (Modals, Overlays & Popovers):** High-density dark glass (`#111827` at 92% opacity with `backdrop-filter: blur(16px)`), bound by a 1px stroke of `rgba(124, 58, 237, 0.25)` and a directional shadow: `0 20px 40px -8px rgba(0, 0, 0, 0.70)`.

### Violet Glow & Interactive Lighting
Active cards or critical items introduce a localized violet aura: a subtle box-shadow ring (`0 0 0 1px #7C3AED`, accompanied by `0 0 20px rgba(124, 58, 237, 0.18)`), creating an intentional optical lift that instantly signals focus.

## Shapes

The geometric architecture embodies a controlled `roundedness: 2` scale, striking an intentional balance between clinical software utility and modern product elegance.

### Geometry Breakdown
- **Base Components (`0.5rem` / `8px`):** Input fields, standard buttons, dropdown menus, table row containers, and status chips.
- **Large Containers (`1rem` / `16px`):** Primary project cards, syllabus panels, modal dialogue boxes, and course overview dashboards.
- **Hero / Master Shelves (`1.5rem` / `24px`):** High-level view wrappers, calendar blocks, and analytics summary widgets.
- **Pills / Status Chips:** Capsule rounding (`9999px`) is applied strictly to meta badges, urgency tags, and small priority indicators to differentiate metadata from actionable rectangular controls.

## Components

### Buttons
- **Primary:** Solid `#7C3AED` background with white text (`Plus Jakarta Sans, weight: 600`), 0.5rem border radius, and an inset optical highlight `inset 0 1px 0 rgba(255, 255, 255, 0.2)`. Hover triggers `#6366F1` and a soft purple halo.
- **Secondary:** Surface `#1E293B` paired with a 1px border of `rgba(255, 255, 255, 0.08)`. Foreground text rests at slate-200, transitioning to pure white on hover.
- **Ghost / Minimal:** Transparent background, slate-400 text, shifting to violet-400 with a `rgba(124, 58, 237, 0.08)` fill on hover.

### Chips & Semantic Status Badges
- **Shape & Sizing:** Fully rounded pill capsules (`9999px`), `label-sm` typography, padding: `0.25rem 0.625rem`.
- **Urgent Priority:** Rose text (`#FB7185`) over `rgba(244, 63, 94, 0.12)` fill with a 1px border of `rgba(244, 63, 94, 0.25)`.
- **Medium Priority:** Amber text (`#FBBF24`) over `rgba(245, 158, 11, 0.12)` fill with a 1px border of `rgba(245, 158, 11, 0.25)`.
- **Low Priority:** Sky blue text (`#7DD3FC`) over `rgba(56, 189, 248, 0.10)` fill with a 1px border of `rgba(56, 189, 248, 0.20)`.
- **Completed:** Emerald text (`#34D399`) over `rgba(16, 185, 129, 0.12)` fill with a 1px border of `rgba(16, 185, 129, 0.25)`.

### Cards & Task Rows
- **Task Cards:** Wrapped in `#111827` with 1px border `#1E293B` and `1rem` corner radii. Padding is set to `1.25rem`. Hover shifts the border to `rgba(124, 58, 237, 0.4)` and lifts the surface slightly with an ambient shadow.
- **Interactive List Rows:** Clean, border-bottom separators (`1px solid rgba(255, 255, 255, 0.04)`), featuring quick-action hover reveal (subtask counts, due date chips, and direct assignment actions).

### Inputs & Selectors
- **Form Fields:** Grounded in `#0B0F19` with a structural 1px border of `#1E293B`, `0.5rem` border radius, and text styled in `Manrope` (`0.9375rem`).
- **Focus State:** 1px border transitions instantly to `#7C3AED` with an outer glow of `0 0 0 3px rgba(124, 58, 237, 0.20)`.

### Checkboxes & Selection Controls
- **Task Checkboxes:** 18px rounded squares (`0.25rem` radius) with 1.5px border of slate-600. When checked, the box transitions to solid `#7C3AED` with a crisp white geometric checkmark. A subtle strikethrough and opacity drop (`0.5`) gracefully cascades across the task title.