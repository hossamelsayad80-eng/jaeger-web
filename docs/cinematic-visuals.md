# WEB-VISUAL-001 — Cinematic homepage foundation

Use the existing Jaeger application imagery, not new stock or AI-generated replacements.

| Web file | Original application file | Git blob |
| --- | --- | --- |
| public/images/jaeger/mountain-bg.jpg | assets/images/mountain_bg.jpg | 9ae11082e203ae15e5c8dd2f0cd05d22ad971057 |
| public/images/jaeger/landing-bg.png | assets/images/landing_bg.png | b24d3e7f6e453b839b635c3b320439e312e434e1 |

Both assets are byte-identical to the app repository. Desktop uses the landscape photograph; mobile uses the portrait photograph. Responsive picture sources use Next.js image optimization; only the appropriate source should load. All copy and links remain server-rendered HTML; images are decorative. No catalogue or coaching changes.

Preview validation required: Next.js build, mobile and desktop layout, image optimizer, text contrast, no unintended source download, image performance, links and accessibility. Do not merge or publish before founder approval.
