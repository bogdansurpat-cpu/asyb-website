# A.Sy.B Premium Mobile Package

This package includes:
- premium home page
- real Next.js project routing
- detailed case study pages
- mobile-first responsive improvements
- WhatsApp floating button
- contact form connected to FormSubmit

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Upload this folder to GitHub
2. Import the repo into Vercel
3. Deploy

## Contact form
Messages go to:
contact@asyb.ro

On the first submission, FormSubmit will send a confirmation email.
Approve it to activate the form.

## Project images
This package uses:
- /public/projects/beverage-1.jpg
- /public/projects/beverage-2.jpg
- /public/projects/beverage-3.jpg
- /public/projects/process-1.jpg
- /public/projects/process-2.jpg
- /public/projects/packaging-1.jpg
- /public/projects/packaging-2.jpg
- /public/projects/packaging-3.jpg

You can replace them later with higher-resolution versions using the same filenames.

## Logo
This version includes your current company logo at /public/logo.png and shows it in the website header.

## Header enhancement
This version improves the logo presentation with a cleaner container, better aspect ratio handling, and stronger visual treatment on both desktop and mobile.

## Updated logo
This version uses your latest provided logo. It is displayed larger in the header and hero section for stronger visibility. A simple SVG wrapper file is included at /public/logo.svg, but this is not a fully vector-traced editable SVG.


## Logo visibility fix
The previous issue was caused by the website referencing /logo.svg. That SVG was only a wrapper that embedded /logo.png, which can fail or not render consistently in some browsers/setups.
This package now uses /logo.png directly everywhere, which is more reliable.


## Animated SVG logo
This version uses an animated vector logo with subtle circuit-trace motion and glow effects.
It also includes a site icon at /app/icon.svg.

## Animation fix
This version fixes the subtitle visibility and keeps only the line animation. All text is now static.

## Logo modification
Removed the 4 diamond shapes and moved the 2 rectangular connector elements into that area.

## Logo balance update
Balanced and cleaned the PLC section and moved the lower line so the INDUSTRIAL SOLUTIONS text stays visible.

## Desktop hover logo
This version adds a subtle hover animation to the logo on desktop only. Mobile remains static.
