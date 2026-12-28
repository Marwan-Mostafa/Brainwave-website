# Brainwave

A responsive landing page for a design, web and content agency.

**[Live site](https://marwan-mostafa.github.io/Brainwave-website/)**

## Features

- Works from small phones (320px) to large screens
- Phone menu, and a project form that opens with the chosen service selected
- Usable with a keyboard, with visible focus and reduced-motion support
- Plain HTML, Tailwind CSS and about 50 lines of JavaScript

The form is a demo: it checks the fields but does not send anything.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | The page |
| `styles/input.css` | Colours, type sizes and shared styles. **Edit this one** |
| `styles/main.css` | Built by Tailwind. Do not edit |
| `scripts/main.js` | Menu and project form |
| `images/` | Photos, illustrations and `icons.svg` |

## Run it

Serve the folder with any static server (for example the VS Code Live Server extension).

To change the styles or add new Tailwind classes, install Node.js and rebuild the CSS:

```bash
npm install
npm run dev     # rebuild on every change
npm run build   # rebuild once
```
