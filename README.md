# DriveResQ landing page

A static site (HTML, CSS, JavaScript) with no build step and no dependencies.

- `index.html`: page content
- `styles.css`: colours and layout
- `script.js`: rescue walkthrough, fee slider, screenshot gallery
- `img/`: app screenshots used on the page

Preview locally: `python3 -m http.server 8080`, then open http://localhost:8080

Deploy: run `npx vercel --prod` in this folder, or import the repo at vercel.com/new
with framework preset "Other" and no build command.
