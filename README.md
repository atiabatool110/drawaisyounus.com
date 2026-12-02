# Dr. Awais Younus — Academic Website

A responsive, static academic portfolio built with HTML, CSS and vanilla JavaScript. No build step or runtime framework is required.

## Included pages

- Home — research identity, academic highlights and profile links
- About — biography, education and career timeline
- Research — four research programmes, including an explicitly identified emerging applied direction
- Publications — searchable and year-filtered curated publication records
- Supervision — postgraduate and undergraduate research overview
- Teaching — courses and teaching areas
- Academic Service — reviewing, external examining and university service
- Events — selected conferences, seminars and training
- Collaboration — international and industry research opportunities
- Contact — professional contact details

## Source and verification notes

Content was prepared from the user's existing academic dossier, the official BZU faculty profile, and the CV currently linked from that profile. The BZU profile was checked on 30 November 2026 and reports 52 journal publications, 11 proceedings/book records, 70 supervision records, and OpenAlex metrics of 428 citations, h-index 13 and i10-index 20 (profile update dated 27 November 2026).

The publications page contains 59 curated records transcribed from the profile and dossier; it is not presented as a verified exhaustive reproduction of all 52 current BZU entries. Please compare the list with the live BZU profile before final public release, especially for DOI, issue, page and author metadata. The official BZU profile remains the authoritative source. Quartiles are intentionally omitted because they vary by year and classification category and need independent verification.

Supervision figures differ between the dossier's detailed tables and the latest BZU profile summary. The public page uses the current BZU profile's aggregate figure (70 entries) and does not publish a potentially inconsistent completed/ongoing breakdown.

The portrait is loaded from the public image URL on the official BZU faculty profile. The official CV PDF is linked directly from BZU. If either URL changes, replace the image or PDF link with a locally hosted updated file.

## Contact and privacy

The site displays the institutional email address already published on the official BZU CV. It does not include analytics, cookies, tracking pixels, forms or third-party scripts beyond Google Fonts. Consider self-hosting the fonts before deployment if you want to eliminate that external font request.

## Local preview

Open `index.html` directly in a browser. For consistent local fetching of `assets/publications.json`, run a simple static server, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Create a GitHub repository named `YOUR-USERNAME.github.io`.
2. Upload the contents of this folder to the repository root (including hidden `.github` and `.well-known` folders).
3. Ensure the default branch is `main`; the included workflow deploys the site on every push.
4. In GitHub repository Settings → Pages, configure GitHub Actions as the build and deployment source if prompted.
5. The `CNAME` file is set to `awaisyounus.com`. Add this domain under Settings → Pages → Custom domain, then configure DNS at the domain registrar.
6. Add GitHub Pages DNS records: A records for `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; AAAA records for `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`; and `www` CNAME to `YOUR-USERNAME.github.io`. Confirm current GitHub Pages documentation before applying DNS.
7. Once GitHub issues the certificate, enable Enforce HTTPS.

## Before public launch — required checks

- Confirm the domain is owned and GitHub username/repository are correct.
- Confirm the current designation and official CASPAM English spelling.
- Confirm the public use of the BZU-hosted portrait and whether a newer professional portrait should replace it.
- Reconcile supervision totals between the dossier and live BZU profile.
- Verify each publication title, authors, journal, year, volume/pages and DOI against publisher pages.
- Verify current editorial board appointments separately from peer-review service.
- Refresh OpenAlex / Google Scholar metrics with a date stamp immediately before launch.
- Review all content for student privacy and obtain permission before publishing named thesis details.
- Test mobile navigation, keyboard access, contrast, links and HTML validation.

## Editing content

- Global styles: `assets/site.css`
- Navigation and publication filtering: `assets/site.js`
- Curated publication data: `assets/publications.json`
- Page content: individual `.html` files

## License

Personal academic portfolio content is intended for the named profile owner. Third-party marks, journal names and publisher metadata remain with their respective owners.
