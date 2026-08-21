# Kohan R&R — website

A single-page site. Plain HTML, CSS and JavaScript — no build step, no
dependencies, no npm. Open `index.html` in a browser and it works.

```
index.html              the whole page
assets/css/styles.css   all styling
assets/js/main.js       menu, gallery filter, lightbox, quote form
assets/img/             photos + logo + favicon
```

**Preview it locally:**

```bash
cd "path/to/Kohan Reno"
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## 1. Swap in real photos  ← do this first

Every image in `assets/img/` is a **branded placeholder**. Each one tells you on
screen what it's for and what size to use. Replace the file, keep the filename,
and the site picks it up — no code changes.

| File | Shows up | Suggested size | Shoot this |
|---|---|---|---|
| `hero.jpg` | Top of page, behind the headline | 1800×1300 | Best finished project, wide. Leave room on the left — text sits there |
| `work-01.jpg` … `work-09.jpg` | The **Our Work** gallery | 1400×1050 (4:3) | One per project, best "after" shot |
| `about.jpg` | About section | 1200×1500 (portrait) | Crew on site, or a signature room |
| `team-crew.jpg` | Team section, wide card | 1800×1150 | The whole crew together |
| `adin.jpg` | Team section, owner card | 900×900 (square) | Adin's headshot |
| `og.jpg` | Preview when the link is shared | 1200×630 | Best photo + nothing important near the edges |
| `logo.jpg` | Header + footer | square | Higher-res logo if you have one — the current file is only 150×150 |

**Phone photos are fine.** Shoot landscape, turn on every light, and open the
blinds. Before/after pairs sell better than anything else on a renovation site.

### Editing a project's caption

Each gallery tile is one `<button class="work-card">` block in `index.html`.
Change the title, the town and the category in the places shown:

```html
<button class="work-card reveal" type="button"
        data-category="bathroom"                   <!-- which filter it belongs to -->
        data-title="Bathroom Renovation"           <!-- shown in the lightbox -->
        data-meta="Newmarket, ON">
  <img src="assets/img/work-02.jpg" alt="Bathroom renovation in Newmarket" ...>
  ...
      <span class="work-card__tag">Bathroom</span>
      <span class="work-card__title">Bathroom Renovation</span>   <!-- shown on the tile -->
      <span class="work-card__loc">Newmarket, ON</span>
```

`data-category` must be one of these five, matching the filter buttons above the
grid:

| Category | Filter button | Covers |
|---|---|---|
| `renovation` | Renovations | Renovation & remodeling, general home improvements |
| `bathroom` | Bathrooms | Bathroom renos, showers, powder rooms |
| `basement` | Basements | Basement renovation |
| `tiling` | Tiling | Floor, wall, backsplash and shower tile |
| `finishes` | Painting & Drywall | Painting, drywall install and repair |
| `lighting` | Pot Lights | Pot light installation |

Copy a whole block to add a project, delete one to remove it — the filters and
the lightbox adjust on their own. If you drop a category entirely, delete its
filter button too (an empty filter just shows nothing).

Adding more team members works the same way: copy an `<article class="person">`
block in the Team section.

---

## 2. Make the quote form actually deliver

**Right now** the form validates, then opens the visitor's email app with all
their answers filled in, addressed to `Contact@kohanrandr.ca`. That works with
zero setup, but it's the weak link: some people don't have an email app set up,
and you'll lose those leads.

**Fix it properly (5 minutes, free).** Sign up at
[formspree.io](https://formspree.io) or [web3forms.com](https://web3forms.com),
point it at `Contact@kohanrandr.ca`, and paste the endpoint they give you into
the top of `assets/js/main.js`:

```js
var FORM_ENDPOINT = "https://formspree.io/f/your-id-here";
```

That's the only change. Submissions then land in the inbox directly and the
visitor stays on the page. Send yourself a test one afterwards.

The form already has a hidden honeypot field that catches most spam bots.

---

## 3. Confirm before going live

Search `index.html` for `✎` — every spot needing a decision is marked. In short:

- **The business name.** You said "Kohan Reno", but the logo and the email
  domain (`kohanrandr.ca`) both say **Kohan R&R**, so the site uses that. To
  switch, change `Kohan R&R` in the header, footer, page title and JSON-LD.
- **The three promises under the hero** — "Free on-site estimates", "Clear,
  written quotes", "Locally owned in Aurora". Only claim what's true.
- **Hours** — currently Mon–Sat 8am–6pm, closed Sundays. Placeholder.
- **The street address.** 9 Jasper Drive is in the footer and in the structured
  data. If that's a home address, decide whether you want it public — a lot of
  trades list only the city. Removing it costs you a little local-search
  ranking. Delete the `<address>` block in the footer and the `"address"` field
  in the JSON-LD to take it out.
- **Service area** — Aurora, Newmarket, Richmond Hill, King City, Vaughan,
  Markham. Edit in the Contact section and the JSON-LD.
- **Project titles and towns** in the gallery are examples built around your
  real service list. Replace with actual jobs.
- **Pot light installation.** Electrical work in Ontario generally has to be
  done by an ESA-licensed contractor and inspected. Make sure how the site
  describes this matches how you actually do it — subcontracted to a licensed
  electrician, or done under your own licence.
- **Insurance / licensing.** Nothing on the site claims either, deliberately.
  If you're insured, say so — it's one of the strongest trust signals a
  renovation company has.
- **No testimonials yet.** When you have a few real ones with permission to use
  them, they belong between Team and How It Works.

---

## 4. Publishing it

Drag the whole folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
— it's live in about ten seconds on a free URL, and you can point
`kohanrandr.ca` at it from Netlify's domain settings. Cloudflare Pages and
GitHub Pages work the same way. Any ordinary web host works too: upload the
folder contents as-is.

Once the real domain is live, update the three `https://kohanrandr.ca/` URLs in
the `<head>` of `index.html` (canonical, `og:url`, `og:image`) so link previews
and search results resolve properly.

---

## Notes

- Works in current Chrome, Safari, Firefox and Edge, on phones and desktops.
- Keyboard accessible throughout: the gallery opens with Enter, moves with
  arrow keys, closes with Escape. Honours "reduce motion" settings.
- Includes `GeneralContractor` structured data, so Google can show the phone
  number, service area and hours directly in local results.
- No cookies, no trackers, no analytics. If you want visitor stats later, add
  Plausible or Fathom rather than Google Analytics — no cookie banner required.
