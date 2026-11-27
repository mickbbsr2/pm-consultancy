# PM Industrial & Project Consultants (PM Consultancy Services)

Official static website for **PM Industrial & Project Consultants** (a unit of **PM Consultancy Services**), located at **L-3/122, Acharya Vihar, Bhubaneswar, Odisha 751013**.

## Stack & Design Highlights
- **Pure Static HTML5 + CSS3 + Vanilla JS** — zero build step, zero npm dependencies, instant deployment on **Cloudflare Pages**, **AWS S3 + CloudFront**, or **GitHub Pages**.
- **Focused Hero + 8 Interactive Service Tabs**: Visitors can switch across all 8 services right in the hero and jump to dedicated SEO-ready service pages or pre-filled WhatsApp enquiries.
- **Refreshed Vector SVG Logos** (`assets/images/pm-logo-light.svg`, `pm-logo-dark.svg`, `favicon.svg`): Clean scalable vector geometry with transparent dark-background support.
- **WhatsApp Enquiry Routing**: Form submissions validate required fields (with honeypot spam protection) and open a pre-formatted WhatsApp message to `+91 94372 29269` with copy-to-clipboard fallback.

## Project Structure
- `index.html` — Landing page with focused hero + 8 service tabs, 8-card grid, sectors, process, and footer
- `about.html` — Practice overview & Odisha regulatory coverage
- `services.html` — All 8 services directory
- `services/*.html` — Individual pages for each of the 8 services with checklists and FAQs
- `enquiry.html` — WhatsApp-powered enquiry form (`?service=` pre-selection supported)
- `contact.html` — Office details, Google Maps embed, and directions
- `404.html` — Branded 404 fallback page
- `assets/css/style.css` — Responsive design system (`#012347`, `#015F73`, `#CF9114`, `#F4F6F8`)
- `assets/js/main.js` — Interactive hero tabs, mobile navigation, FAQ accordions, and WhatsApp form logic

## Deployment

### Cloudflare Pages
1. Connect GitHub repository `mickbbsr2/pm-consultancy` in Cloudflare Pages.
2. **Build command:** *(leave empty)*
3. **Build output directory:** `/` (or `.`)
4. Deploy!

### AWS S3 + CloudFront
1. Upload the repository root files to your S3 bucket.
2. Set CloudFront Default Root Object to `index.html` and Custom Error Response `404` -> `/404.html`.

### Local Preview
```powershell
python -m http.server 8080
```
Then visit `http://localhost:8080`.
