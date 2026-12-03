# Little Witch AOV – safe cleanup notes

This pass is intentionally conservative. It does not rewrite page markup or JavaScript behavior.

## Changed
- Removed the later duplicate `.primary-button, .outline-button` CSS block that overrode the compact button rules above it.
- The compact button settings are now effective: smaller gap, padding, font size, and radius.

## Kept unchanged
- All HTML pages and their content.
- All JavaScript files and data, including the hero list.
- Existing archive layouts, image sources, menu behavior, and page-specific styles.

## Why the JavaScript was not shortened
- `heroes.js` is primarily the archive's hero data, not redundant application logic. Its line count is mostly records and should not be reduced by deleting or hiding data.
- `hero-detail.js` and `avatar-frame.js` contain image fallback and interaction behavior. Rewriting these safely should be a separate step with browser testing.

## Recommended next refactor
1. Consolidate repeated CSS selectors in small groups, checking each page after every change.
2. Separate the hero data from rendering logic only if the data format and page loading are kept compatible.
3. Move inline scripts from HTML into page-specific JS files, then test every page.
