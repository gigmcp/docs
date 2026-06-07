<p align="center">
  <img src="static/img/banner-dark.png" alt="Gig'MCP" width="600" />
</p>

# Gig'MCP Documentation

Documentation site for [Gig'MCP](https://github.com/gigmcp/gigmcp) — the security-first MCP gateway — and the [Gig'MCP Registry](https://github.com/gigmcp/registry). Built with [Docusaurus](https://docusaurus.io/), served at [docs.gigmcp.dev](https://docs.gigmcp.dev).

## Development

```bash
npm install
npm start        # dev server at http://localhost:3000
npm run build    # production build into ./build
npm run serve    # serve the production build locally
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages (custom domain `docs.gigmcp.dev` via `static/CNAME`).

One-time repo setup: **Settings → Pages → Source: GitHub Actions**, and a DNS `CNAME` record pointing `docs.gigmcp.dev` at `gigmcp.github.io`.

## Structure

- `docs/` — documentation content (Markdown), organized into Getting Started, Architecture, Gateway Guide, Registry, Contributing, and Reference
- `src/pages/index.tsx` — landing page
- `src/css/custom.css` — Gig'MCP theme (Geist typeface, black/white)
- `static/` — brand assets, fonts, `CNAME`
