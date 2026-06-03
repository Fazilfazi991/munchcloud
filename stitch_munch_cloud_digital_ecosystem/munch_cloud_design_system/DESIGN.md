---
name: Munch Cloud Design System
colors:
  surface: '#fff8ef'
  surface-dim: '#e0d9cf'
  surface-bright: '#fff8ef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf3e8'
  surface-container: '#f4ede2'
  surface-container-high: '#eee7dd'
  surface-container-highest: '#e8e2d7'
  on-surface: '#1e1b15'
  on-surface-variant: '#5f3f3a'
  inverse-surface: '#333029'
  inverse-on-surface: '#f7f0e5'
  outline: '#946e69'
  outline-variant: '#e9bcb6'
  surface-tint: '#c00006'
  primary: '#bc0006'
  on-primary: '#ffffff'
  primary-container: '#e90b0e'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb4a9'
  secondary: '#785a00'
  on-secondary: '#ffffff'
  secondary-container: '#fdcb4f'
  on-secondary-container: '#725500'
  tertiary: '#5d5c5b'
  on-tertiary: '#ffffff'
  tertiary-container: '#757474'
  on-tertiary-container: '#f7feff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4a9'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930003'
  secondary-fixed: '#ffdf9b'
  secondary-fixed-dim: '#f1c045'
  on-secondary-fixed: '#251a00'
  on-secondary-fixed-variant: '#5b4300'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#fff8ef'
  on-background: '#1e1b15'
  surface-variant: '#e8e2d7'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Sora
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-bold:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  caption:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style
This design system embodies a premium, high-energy food-tech aesthetic tailored for the modern culinary landscape of Qatar. It balances the urgency of food delivery with the sophistication of high-end culinary concepts. 

The style is **Modern Minimalist with High-Impact Accents**, characterized by expansive "Warm Cream" surfaces, generous whitespace, and bold hits of "Primary Red." It utilizes tactile depth through soft shadows and organic, highly rounded corners to evoke a friendly yet professional atmosphere. The visual narrative focuses on clarity, appetizing color pops, and a seamless fusion of technology and taste.

## Colors
The color strategy employs a 60-30-10 distribution to maintain a premium feel without overwhelming the user.
- **Base (60%):** Use `cream-warm` for main application backgrounds and `white` for content cards to create subtle layering.
- **Contrast (20%):** Use `black-near` and `charcoal` for footers, dark-mode sections, and high-contrast typography.
- **Action (15%):** `red-primary` is the primary brand signifier, reserved for call-to-actions, active states, and critical branding elements. `red-deep` is used for hover states and gradients.
- **Accent (5%):** `gold-warm` is used sparingly for premium badges, ratings, and highlighting "partnership" or "loyalty" features.

## Typography
The typography system is designed for high readability and a "tech-forward" personality. 
- **Headlines:** Sora provides a geometric, bold structure that feels modern and impactful. It is excellent for Arabic character matching due to its balanced x-height. Use `display-lg` for hero sections and `headline-md` for card titles.
- **Body:** DM Sans is used for all long-form text and interface labels. It is neutral and highly legible at smaller scales. 
- **Internationalization:** For Arabic support, ensure a fallback to a compatible geometric Sans (like IBM Plex Sans Arabic) to maintain the visual weight of Sora.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a 12-column structure for desktop and a 4-column structure for mobile.
- **Rhythm:** Use a base 8px grid. Most internal component spacing should use `md` (16px) or `lg` (24px).
- **Margins:** Desktop views should maintain a minimum of 80px side margins or a max-width container of 1280px. Mobile margins are set to 20px.
- **Section Dividers:** Instead of harsh horizontal lines, use subtle curved SVG dividers (concave and convex) to separate major sections (e.g., Hero to Brand Grid).

## Elevation & Depth
This design system uses a "Soft Layering" approach to create hierarchy.
- **Level 0 (Base):** `cream-warm` background.
- **Level 1 (Cards):** `white` surfaces with a "Soft Ambient Shadow" (0px 10px 30px rgba(21, 21, 21, 0.05)).
- **Level 2 (Interaction):** Active elements or hovered cards use a more pronounced shadow (0px 15px 40px rgba(245, 27, 23, 0.12)) to create a lifting effect.
- **Glassmorphism:** Use a light background blur (20px) for floating navigation bars to maintain context of the vibrant food imagery beneath.

## Shapes
The shape language is organic and friendly.
- **Cards:** Use a generous 24px radius (`rounded-xl` equivalent) for primary brand and product cards.
- **Buttons:** All primary and secondary buttons are **Pill-Shaped** to reinforce the friendly, modern food-tech vibe.
- **Media:** Food photography should always feature rounded corners (minimum 18px) to avoid a "sharp" corporate look.

## Components

### Headers & Navigation
- **Structure:** Transparent glassmorphic background with `black-near` text. 
- **Logo:** Centered or left-aligned; always use the `red-primary` version.
- **CTA:** A single pill-shaped button in `red-primary` for "Order Now" or "Partner With Us."

### Brand Cards
- **Style:** `white` background, 24px corner radius, soft shadow.
- **Content:** Large imagery on top, followed by `headline-md` title and `body-md` description.
- **Accent:** Use a small `gold-warm` tag for "Featured" or "New" concepts.

### Business Partnership Section
- **Background:** `black-near`.
- **Typography:** `white` text with `red-primary` highlights.
- **Visuals:** Use high-contrast photography with a 15% `black` overlay.
- **Inputs:** Dark-themed input fields with `charcoal` backgrounds and `red-primary` focus states.

### Buttons
- **Primary:** `red-primary` background, `white` text, pill-shaped.
- **Secondary:** Transparent background, `red-primary` 2px border, pill-shaped.
- **Tertiary:** `black-near` background, `white` text (for high-contrast sections).

### Footers
- **Background:** `black-near`.
- **Text:** `cream-warm` (at 70% opacity) for links, `white` for headings.
- **Layout:** 4-column grid including Brand Story, Quick Links, Tech Solutions, and Social links.