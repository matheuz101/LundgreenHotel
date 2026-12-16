# Lundgreen Hotel project conventions

- Every new HTML page must include the Lundgreen logo as its favicon in the document `<head>`: `<link rel="icon" type="image/png" href=".../imgs/lundgreen-logo.png">`.
- Set the favicon path relative to the HTML file's directory. The image asset is `imgs/lundgreen-logo.png` at the project root.

## Brand colors

- Use the shared color variables from `style.css` as the source of truth:
  - Forest: `#273D2A` (`--forest`), the primary brand color.
  - Deep forest: `#203324` (`--forest-deep`), for darker brand surfaces and hover states.
  - Charcoal: `#2B2B2B` (`--charcoal`), for dark surfaces.
  - Cream: `#FFFDEB` (`--cream`), for warm section backgrounds.
  - Paper: `#FFFEFA` (`--paper`), the default page background.
  - Ink: `#171916` (`--ink`), the primary text color.
  - Muted: `#555851` (`--muted`), for secondary text.
- Use white (`#FFFFFF`) for clean surfaces and reversed text. Use `#373A35` for softer body copy, `#625D55` for secondary labels, and `#E9D2AC` / `#D9B981` for warm gold accents and focus details where appropriate.
- Keep new pages within this palette. Prefer the shared variables over repeating their hex values; use additional shades only for specific UI states or image placeholders.

## Typography

- Use `"Libre Caslon Display", Georgia, serif` (`--serif`) for headings and expressive display text.
- Use `"Nunito Sans", Arial, sans-serif` (`--sans`) for body copy, navigation, buttons, and interface labels.
- The shared stylesheet sets body copy to `16px` with `1.6` line-height. Headings use the serif family at regular weight; size them responsively to fit each layout.
- Keep the fallbacks in the font stacks so pages remain readable if the web fonts do not load.
