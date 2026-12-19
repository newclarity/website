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
| `loopsListId` | Loops mailing list ID signups join. Must be a Public list in Loops. Empty: no list. |
| `cfAnalyticsToken` | Cloudflare Web Analytics token. Empty: no analytics script loads. |
| `policyDate` | Effective date on the Privacy Policy and Terms. |

## Branches and deploy

Trunk-based, no pull requests. Day-to-day work goes on `dev`, which runs no workflows. When it's ready, merge `dev` into `main` and push: every push to `main` builds the site and publishes it to GitHub Pages (README-only and `docs/` changes skip the deploy).

In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

A pre-push hook in `.githooks/` builds the site before every push, so a broken template shows up locally instead of in Actions. Turn it on once per clone:

```sh
git config core.hooksPath .githooks
```

`git push --no-verify` skips it once.
