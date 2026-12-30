# Tool logos

Drop an official logo here named by the tool's slug from `src/data/tools.js`:

    canva.svg   photoshop.svg   figma.svg   google-ads.svg   ...

`LogoWall.astro` detects the file and swaps the wordmark tile for the image.
No code change needed.

SVG is preferred. PNG works; use at least 2x the display size (tiles render
at about 104x30, so 240x70 or larger).

Only add a logo you are permitted to use. Most companies publish brand
guidelines that allow naming a product in a "tools we teach" context while
restricting the mark itself. The wordmark fallback is the safe default and
is what ships until a file is added here.
