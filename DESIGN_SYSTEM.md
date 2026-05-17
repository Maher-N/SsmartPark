# Design System Documentation

This file documents the current implemented design system in this project.

## 1. Foundations

### 1.1 Brand Fonts
- Primary UI: `Inter`
- Display/Headings: `Readex Pro`
- Arabic support: `Tajawal`
- Source: `src/styles/fonts.css`

### 1.2 Core Theme Tokens
Defined in `src/styles/theme.css`.

#### Light mode
- `--background`: `#ffffff`
- `--foreground`: `oklch(0.145 0 0)`
- `--card`: `#ffffff`
- `--card-foreground`: `oklch(0.145 0 0)`
- `--primary`: `#030213`
- `--primary-foreground`: `oklch(1 0 0)`
- `--secondary`: `oklch(0.95 0.0058 264.53)`
- `--secondary-foreground`: `#030213`
- `--muted`: `#ececf0`
- `--muted-foreground`: `#717182`
- `--accent`: `#e9ebef`
- `--accent-foreground`: `#030213`
- `--destructive`: `#d4183d`
- `--destructive-foreground`: `#ffffff`
- `--border`: `rgba(0, 0, 0, 0.1)`
- `--input`: `transparent`
- `--input-background`: `#f3f3f5`
- `--switch-background`: `#cbced4`
- `--ring`: `oklch(0.708 0 0)`
- `--radius`: `0.625rem`

#### Dark mode
- Uses `.dark` token overrides in `src/styles/theme.css`
- Includes overrides for: background, foreground, primary/secondary/accent/muted/destructive, border, input, ring, sidebar, charts

### 1.3 Sidebar Tokens
- `--sidebar`
- `--sidebar-foreground`
- `--sidebar-primary`
- `--sidebar-primary-foreground`
- `--sidebar-accent`
- `--sidebar-accent-foreground`
- `--sidebar-border`
- `--sidebar-ring`

### 1.4 Chart Tokens
- `--chart-1`
- `--chart-2`
- `--chart-3`
- `--chart-4`
- `--chart-5`

### 1.5 Typography Baseline
Set in `@layer base` (`src/styles/theme.css`):
- `h1`: `var(--text-2xl)`, medium weight
- `h2`: `var(--text-xl)`, medium weight
- `h3`: `var(--text-lg)`, medium weight
- `h4`: `var(--text-base)`, medium weight
- `label`: `var(--text-base)`, medium weight
- `button`: `var(--text-base)`, medium weight
- `input`: `var(--text-base)`, normal weight
- Default line-height for these elements: `1.5`

## 2. Accessibility & Interaction Rules

Defined in `src/styles/index.css`.

### 2.1 Focus states
- Global `:focus-visible` outline: `3px solid #001081`
- Outline offset: `3px`
- Radius: `6px`
- Optional white focus override class: `.focus-ring-white`

### 2.2 Input focus treatment
- `outline: 2px solid #001081`
- `border-color: #001081 !important`
- `box-shadow: 0 0 0 3px rgba(0, 16, 129, 0.12)`

### 2.3 Placeholder style
- Input/textarea placeholder color: `#D1D4D4`
- Font family: `Readex Pro, Inter, sans-serif`

### 2.4 Utilities
- `.sr-only` accessibility utility
- `.no-scrollbar` utility
- `.snap-x-mandatory` momentum scroll helper

## 3. Layout, Spacing, Radius, Elevation

### 3.1 Implemented radius scale
- Theme radius base: `0.625rem`
- Derived token radii:
  - `--radius-sm`: `calc(var(--radius) - 4px)`
  - `--radius-md`: `calc(var(--radius) - 2px)`
  - `--radius-lg`: `var(--radius)`
  - `--radius-xl`: `calc(var(--radius) + 4px)`

### 3.2 Common spacing usage
From current screens/components:
- Screen/container spacing commonly uses Tailwind scale equivalents of `8`, `12`, `16`, `20`, `24`, `28`, `32` px
- Interactive controls are generally designed around mobile touch-friendly sizes (44px+)

### 3.3 Shadows/elevation
Used across core and EDS components with semantic depth levels:
- Subtle card shadows
- Elevated CTA shadows
- Focus ring glow on form controls
- Emergency and success CTA stronger shadow treatments

## 4. Color System (Extended EDS Usage in App)

In addition to core theme tokens, screens/components use EDS-oriented colors:
- Primary blue family (`#001081`, `#525DC1`, `#00094D`, `#0000FF`)
- Neutral family (`#212121` through `#FFFFFF` variants)
- Mint/success family (`#1FED93`, `#00C853`, `#10774A`)
- Warning/error family (`#FFB300`, `#D32F2F`, `#B71C1C`)
- Contextual tints for cards/sections (light blue, mint, amber, and neutral backgrounds)

Reference implementations:
- `src/app/components/EdsButton.tsx`
- `src/app/theme/emergencyTheme.ts`
- screen-level components in `src/app/pages` and `src/app/components/screens`

## 5. Component System

### 5.1 Core Button Primitives

#### Shadcn/Radix button
File: `src/app/components/ui/button.tsx`

Variants:
- `default`
- `destructive`
- `outline`
- `secondary`
- `ghost`
- `link`

Sizes:
- `default` (`h-9`)
- `sm` (`h-8`)
- `lg` (`h-10`)
- `icon` (`size-9`)

#### EDS button
File: `src/app/components/EdsButton.tsx`

Variants:
- `primary`
- `danger`
- `success`
- `ghost`
- `outline`

Sizes:
- `md`
- `sm`

Specs:
- Font: `Readex Pro, Inter, sans-serif`
- Radius: `7px`
- Primary min-height: `56px`
- Secondary min-height: `48px`
- Optional icon support

### 5.2 Emergency Theme System
File: `src/app/theme/emergencyTheme.ts`

Emergency types and gradients:
- `lost-child`: `#C62828 -> #D32F2F`
- `medical`: `#0277BD -> #01579B`
- `fire`: `#E65100 -> #BF360C`
- `security`: `#5E35B1 -> #4527A0`
- `accident`: `#B77B00 -> #8D6E00`
- `other`: `#42566B -> #2F3D4C`

### 5.3 Reusable App Components
Files under `src/app/components`:
- `EDSHeader`
- `PhoneShell`
- `SideNav`
- `MiniMap`
- `ColorCard`
- `ColorSection`
- `ReferenceTable`
- `ImageWithFallback`
- `PhoneStatusBar` (in `ui`)
- `SARSymbol` (in `ui`)

### 5.4 UI Primitive Catalog
Files under `src/app/components/ui`:
- `accordion`
- `alert`
- `alert-dialog`
- `aspect-ratio`
- `avatar`
- `badge`
- `breadcrumb`
- `button`
- `calendar`
- `card`
- `carousel`
- `chart`
- `checkbox`
- `collapsible`
- `command`
- `context-menu`
- `dialog`
- `drawer`
- `dropdown-menu`
- `form`
- `hover-card`
- `input`
- `input-otp`
- `label`
- `menubar`
- `navigation-menu`
- `pagination`
- `popover`
- `progress`
- `radio-group`
- `resizable`
- `scroll-area`
- `select`
- `separator`
- `sheet`
- `sidebar`
- `skeleton`
- `slider`
- `sonner`
- `switch`
- `table`
- `tabs`
- `textarea`
- `toggle`
- `toggle-group`
- `tooltip`
- `use-mobile` hook
- `utils`

## 6. Design Principles in Current Implementation

- Token-first theming via CSS variables (`theme.css`)
- Utility-first layout/styling (Tailwind)
- Component variants for consistency (`cva`)
- Accessibility-aware focus and input behavior
- Mobile-first interaction sizing and screen composition
- Semantic emergency theming separated from neutral UI theme

## 7. Source of Truth Files

- Theme tokens: `src/styles/theme.css`
- Global behavior/accessibility styles: `src/styles/index.css`
- Font loading: `src/styles/fonts.css`
- Tailwind entry: `src/styles/tailwind.css`
- Button primitives: `src/app/components/ui/button.tsx`
- EDS-specific CTA component: `src/app/components/EdsButton.tsx`
- Emergency semantic theme: `src/app/theme/emergencyTheme.ts`
- UI primitive library: `src/app/components/ui/*`

## 8. Notes

- The project currently contains both generic theme tokens and EDS-specific visual tokens at component/screen level.
- If needed, the next step is to fully normalize screen-level hardcoded colors into named design tokens inside `theme.css`.
