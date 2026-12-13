# Andrew Cottell | Recruiter portfolio

Open `index.html` in Chrome or Safari from Finder. All site assets and internal links are relative. No build step or server is required.

## Navigation

- **Home:** introduction, updated black-and-white portrait, At a Glance, Milestones and Featured Projects.
- **Work (`work.html`):** selected cases; published research and workflows; built independent evaluator; proposed go-to-market experiment. Section links keep this longer page easy to scan.
- **Experience (`experience.html`):** all eight roles, with the original dates and bullets preserved. Direct history link: `experience.html#work-experience`.
- **About:** first-person bio and My Tech Stack, with a link to the separate career history.
- **Contact:** direct email, downloadable résumé, LinkedIn and links into the work. The résumé is stored locally in `assets/andrew-cottell-resume.pdf`.

External HTTP/HTTPS links use `target="_blank"` and `rel="noopener noreferrer"`, plus screen-reader text announcing the new tab. Internal navigation stays in the current tab.

## Older links

`projects.html` redirects to Work and preserves the fragment when JavaScript is available. When JavaScript is disabled in the browser, HTML meta refresh routes it to `work.html#selected-work`. Manual links to cases, evaluator and proposed experiment are included as a fallback.

Old `about.html#work-experience` and `about.html#work-experience-title` bookmarks route to Experience with JavaScript. Without scripts, About retains a visible section linking to the complete history.

Content and links remain readable without scripts. The evaluator explanation uses native HTML details/summary. Reduced motion disables scroll reveals, hover motion and smooth scrolling.

## Optional localhost preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/index.html`.

## GitHub Pages

Repository: `mooncouch/portfolio`. The project URL is `https://mooncouch.github.io/portfolio/`. All internal links and assets use relative paths so the site works under `/portfolio/` as well as locally.

For free hosting, the repository owner must set the repository visibility to **Public**, then open **Settings → Pages**, select **Deploy from a branch**, select **main** and **/(root)**, and save. The `.nojekyll` file keeps this plain static site free of Jekyll processing.

All three JPEG assets have their embedded metadata removed, including EXIF, GPS, IPTC, XMP and JPEG comments. The compressed image pixels are unchanged.
