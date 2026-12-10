# Dr. Abul Hasnat Mohsin: personal website

Static site: plain HTML, CSS and a little JavaScript. No build step.

Files: `index.html`, `styles.css`, `script.js`, `1666805537311.jpeg` (portrait).

## Preview locally
Open `index.html`, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy with cPanel
1. In cPanel, open **Git Version Control**, then **Create**, and clone this repository (use the HTTPS URL; for a private repo add a deploy key under the repo's Settings and use the SSH URL).
2. Edit `DEPLOYPATH` in `.cpanel.yml` to the real document root, replacing `CPANELUSER`.
3. In Git Version Control, click **Manage**, then **Pull or Deploy**, then **Deploy HEAD Commit**.

cPanel only deploys when the working tree is clean and `.cpanel.yml` is committed.
