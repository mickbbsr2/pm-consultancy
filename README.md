# PM Industrial Consultancy (PM Consultancy Services)

Official static website for **PM Industrial Consultancy** (a unit of **PM Consultancy Services**), located at **L-3/122, Acharya Vihar, Bhubaneswar, Odisha 751013**.

## Stack & Design Highlights
- **Pure Static HTML5 + CSS3 + Vanilla JS** — zero build step and zero npm dependencies; deployed as static assets on **Cloudflare Workers**.
- **Focused Hero + 7 Interactive Service Tabs**: Visitors can switch across the seven listed consultancy services and jump to dedicated SEO-ready service pages or pre-filled WhatsApp enquiries.
- **Refreshed Vector SVG Logos** (`assets/images/pm-logo-light.svg`, `pm-logo-dark.svg`, `favicon.svg`) + **1200×630 Open Graph Preview** (`assets/images/og-image.png`).
- **WhatsApp Enquiry Routing**: Form submissions validate required fields (with honeypot spam protection) and open a pre-formatted WhatsApp message to `+91 94372 29269` with copy-to-clipboard fallback.
- **SEO, Local Geo-SEO & GEO Ready**:
  - Canonical tags, Open Graph & Twitter cards across all pages
  - `geo.region` (`IN-OR`), `GeoCoordinates`, `areaServed`, and Odisha industrial belt coverage
  - `ProfessionalService`, `Service`, `FAQPage`, `BreadcrumbList`, and `ContactPage` JSON-LD schemas
  - `llms.txt` at site root + AI/search crawler directives in `robots.txt`

## Custom Domain
The canonical host is `https://pmconsultancyservices.in` (without `www`). Canonical tags, `sitemap.xml`, `robots.txt`, `llms.txt`, and JSON-LD use this host and clean, extensionless page URLs.

To redirect `www.pmconsultancyservices.in` to the canonical host, create a Cloudflare **Single Redirect** rule matching the `www` hostname, returning a permanent (301) redirect to `https://pmconsultancyservices.in` while preserving the path and query string. The `www` DNS record must remain proxied through Cloudflare.

Legacy URLs for services no longer offered redirect to the current services directory using Workers Static Assets redirects in `_redirects`.

## Deployment

### Cloudflare Workers (Static Assets)
1. Connect GitHub repository `mickbbsr2/pm-consultancy` to the `pm-consultancy` Worker.
2. **Build command:** *(leave empty)*
3. **Build output directory:** `/`
4. Deploy!

### AWS S3 + CloudFront
1. Upload the repository root files to your S3 bucket.
2. Set CloudFront Default Root Object to `index.html` and Custom Error Response `404` -> `/404.html`.

### Local Preview
```powershell
python -m http.server 8080
```
Then visit `http://localhost:8080`.
