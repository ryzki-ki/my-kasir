---
name: Precision Retail
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3f484c'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6f787d'
  outline-variant: '#bec8cd'
  surface-tint: '#006781'
  primary: '#005a71'
  on-primary: '#ffffff'
  primary-container: '#0e7490'
  on-primary-container: '#d3f1ff'
  inverse-primary: '#81d1f0'
  secondary: '#21667d'
  on-secondary: '#ffffff'
  secondary-container: '#a5e3fe'
  on-secondary-container: '#22667e'
  tertiary: '#005b6b'
  on-tertiary: '#ffffff'
  tertiary-container: '#007589'
  on-tertiary-container: '#caf3ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b9eaff'
  primary-fixed-dim: '#81d1f0'
  on-primary-fixed: '#001f29'
  on-primary-fixed-variant: '#004d62'
  secondary-fixed: '#baeaff'
  secondary-fixed-dim: '#91cfea'
  on-secondary-fixed: '#001f29'
  on-secondary-fixed-variant: '#004d62'
  tertiary-fixed: '#acedff'
  tertiary-fixed-dim: '#4cd7f6'
  on-tertiary-fixed: '#001f26'
  on-tertiary-fixed-variant: '#004e5c'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  price-display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.04em
  numpad:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 24px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  sidebar-width: 380px
  touch-target: 48px
---

## Brand & Style
The design system is engineered for high-velocity retail environments where clarity and reliability are paramount. The brand personality is professional, utilitarian, and dependable, designed to instill confidence in both the merchant and the customer. 

The aesthetic follows a **Corporate / Modern** approach with a focus on functional minimalism. It prioritizes information density and tap-target accessibility over decorative elements. The interface uses a systematic layout to separate operational zones (inventory) from transactional zones (cart), ensuring the user's mental model remains organized during busy shifts.

## Colors
The palette is anchored by professional teals and deep blues to convey stability. 
- **Primary (#0E7490):** Used for main action buttons, active states, and primary navigation.
- **Secondary (#155E75):** Used for headers, structural accents, and focused interactive elements.
- **Surface Neutrals:** A range of cool grays from `#F8FAFC` to `#E2E8F0` are used to differentiate the product grid from the sidebar cart.
- **High-Contrast Accents:** Success and error states use highly saturated greens and reds to ensure transactional feedback is unmistakable.

## Typography
This design system utilizes **Inter** for its exceptional legibility and neutral character. A secondary monospaced font, **JetBrains Mono**, is introduced specifically for SKU numbers, barcodes, and receipt previews to ensure character alignment and a technical feel.

- **Scale:** Bold, tight tracking is used for headers to maximize screen real estate.
- **Emphasis:** Numerical values (prices, quantities) are given increased weight and size compared to descriptive text.
- **Mobile Adaptivity:** For small-screen terminal devices, `headline-lg` scales down to 24px to prevent text wrapping in critical action headers.

## Layout & Spacing
The layout uses a **split-pane fixed grid** optimized for touch interaction.
- **Main Area (Fluid):** A responsive grid of product cards that adjusts based on screen width.
- **Transactional Sidebar (Fixed):** A 380px sidebar on the right (or left, based on settings) that houses the persistent shopping cart.
- **Rhythm:** An 8px baseline grid ensures consistent alignment. Minimum touch targets are strictly maintained at 48px to accommodate fast-paced input without errors.
- **Margins:** 24px outer page margins, with 16px gutters between cards and list items.

## Elevation & Depth
Depth is used sparingly to maintain a clean, professional appearance.
- **Tonal Layers:** The primary background uses the base neutral color, while the sidebar uses a slightly darker or lighter tint to create a clear "container" feel.
- **Low-Contrast Outlines:** Instead of heavy shadows, components like cards and input fields use 1px borders (`#E2E8F0`).
- **Modals:** Use a heavy backdrop blur (12px) and a medium-diffused shadow (0px 10px 25px rgba(0,0,0,0.1)) to pull focus during checkout or payment processing.
- **Active State:** Buttons utilize a slight "pressed" inner shadow or a subtle darken-transform to provide tactile feedback.

## Shapes
The shape language is **Soft (0.25rem)**. This provides a balance between the rigid efficiency of sharp corners and the overly casual nature of fully rounded elements. 
- **Small Components:** Checkboxes and small tags use `rounded-sm` (2px).
- **Primary Components:** Buttons, input fields, and product cards use the base `rounded` (4px).
- **Containers:** Large modals and the cart container use `rounded-lg` (8px) to soften the overall appearance of large blocks.

## Components
- **Product Cards:** Feature a top-aligned image (if available), bold price label in the bottom right, and a subtle border that changes to the primary teal on tap.
- **Cart List:** High-density rows with clear "plus/minus" quantity steppers. Swipe-to-delete gestures should be supported on touch devices.
- **Primary Buttons:** Solid primary color backgrounds with white text. "Pay" or "Checkout" buttons should span the full width of the sidebar.
- **Numerical Inputs:** Large, high-contrast pads for price entry and quantity. Use a 2-pixel border on focus.
- **Transaction Modals:** Centered overlays with clear, sequential steps (Payment Method -> Processing -> Success/Receipt).
- **Status Chips:** Small, uppercase labels for inventory status (e.g., "LOW STOCK") using the status color palette with a 10% opacity background of the same hue.