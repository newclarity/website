# newclarity.net

The NewClarity website. Built with [Hugo](https://gohugo.io/) and a small hand-written theme (no third-party theme), deployed to GitHub Pages by GitHub Actions.

## Run it locally

Install Hugo **0.172.1** (the version pinned in `.github/workflows/pages.yml`), then:

```sh
hugo server
```

Open http://localhost:1313/.

## Layout

- `content/` – one Markdown file per page. Front matter holds the headline and lead; the body is the page copy.
- `layouts/` – templates. `index.html` is the home page, `404.html` the not-found page, `_default/` the rest.
- `assets/css/site.css` – all styles. `assets/js/signup.js` – the Endless beta signup form.
- `static/` – fonts (IBM Plex, OFL), favicon, avatar.
- `hugo.toml` – site settings, including the switches below.

## Switches in `hugo.toml`

| Param | What it does |
| --- | --- |
| `loopsFormId` | Loops form ID for the Endless beta signup. Empty: the form says signup isn't open yet. |
| `cfAnalyticsToken` | Cloudflare Web Analytics token. Empty: no analytics script loads. |
| `policyDate` | Effective date on the Privacy Policy and Terms. |

## Deploy

Every push to `master` builds the site and publishes it to GitHub Pages. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
