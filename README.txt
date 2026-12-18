PNRC Proposal Generator (web app)
Designed and developed by Kalpana Zala

Deploy: drag this whole folder onto https://app.netlify.com/drop (or connect a GitHub repo in Netlify).
Use: open the site in Chrome/Edge on an office PC -> fill client details, scope and fees -> Download PDF -> Save as PDF.

Files
- index.html            app (form, preview, save/export)
- proposal-template.js  fixed proposal text & layout (edit here to change fixed wording)
- proposal.css          fixed design
- assets/cert1.svg, cert2.svg   ISO certificates (replace when renewed)
- assets/logo.png, signature.png
- vendor/paged.polyfill.min.js  page layout engine (Paged.js, MIT licence)
- fonts/                Carlito fallback font (used only where Calibri is not installed)
