# Dr. Abul Hasnat Mohsin: personal website

Static site: plain HTML, CSS and a little JavaScript. No build step.

Files: `index.html`, `styles.css`, `script.js`, `1666805537311.jpeg` (portrait).

## Preview locally
Open `index.html`, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy with cPanel
1. Push to `main`: the GitHub Action (`.github/workflows/deploy-branch.yml`) publishes the site files and `.cpanel.yml` to the `deploy` branch.
2. In cPanel, open **Git Version Control**, then **Create**, and clone this repo, then check out the `deploy` branch (private repo: add a deploy key under Settings, Deploy keys, and use the SSH URL).
3. Edit `DEPLOYPATH` in `.cpanel.yml` on `main` (the Action copies it to `deploy`) to the real document root, replacing `CPANELUSER`.
4. In Git Version Control, click **Manage**, then **Pull or Deploy**, then **Deploy HEAD Commit**.

cPanel only deploys when the working tree is clean and `.cpanel.yml` is committed.

## Hosting notes (hasnat.info on OrangeHost cPanel, account smartco1)
- Clone path and `DEPLOYPATH`: `/home/smartco1/repositories/hasnat-website/`; cPanel deploys the `deploy` branch.
- The domain `hasnat.info` must have this folder as its document root (cPanel, Domains), or change `DEPLOYPATH` to the real document root.
- `server.js` is not needed: this is a static site, so no Node.js app setup is required.
