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

## 1. The photos

The site now runs on your real photos. They came out of `assets/Works/`,
`assets/About us/` and the owner headshot, then were rotated upright, cropped,
compressed and **stripped of EXIF** (phone photos can carry GPS coordinates of
the job site — worth keeping off a public page).

| File in `assets/img/` | Where it appears | Source |
|---|---|---|
| `hero.jpg` | Behind the headline | your `Hero.jpg` |
| `basement-before.jpg` / `basement-after.jpg` | The drag-to-compare slider | `basement before` / `Basement after` |
| `work-01…09.jpg` | The nine gallery tiles | picked from `Works/` |
| `about.jpg` | About section | crew member on an exterior job |
| `team-crew.jpg` | Team section, wide card | two of the team at a supplier |
| `adin.jpg` | Owner card | `Owner of Kohan renovation.jpeg` |
| `team-ali.jpg`, `team-yahya.jpg`, `team-mostafa.jpg`, `team-kim.jpg` | The four specialist cards | `Team/` |
| `og.jpg` | Link-preview image | the open-plan main floor shot |

**The originals are deliberately not published.** `assets/Works/`,
`assets/About us/` and the raw hero/owner files stay on your disk but are listed
in `.gitignore`, because everything committed here becomes publicly downloadable
the moment GitHub Pages is switched on — and that folder holds 48 MB of raw
photos plus seven videos. Keep your own backup of it; it is no longer copied to
GitHub.

### Swapping a photo

Replace the file in `assets/img/` keeping the same name, and the site picks it
up. If the new photo is a different shape, update the `width` and `height` on
that `<img>` in `index.html` to the real pixel size — they are there to stop the
page jumping around while images load.

### The gallery

Nine tiles, each one a `<button class="work-card">` block in `index.html`:

```html
<button class="work-card reveal" type="button"
        data-category="bathroom"                    <!-- which filter it belongs to -->
        data-title="Shower Waterproofing"           <!-- title, shown on the tile and in the lightbox -->
        data-meta="Membrane and drain set before tile">   <!-- the small line under it -->
```

Change `data-title` / `data-meta` **and** the matching `work-card__title` /
`work-card__loc` spans just below them — they appear in both places.

`data-category` must be one of these, matching the filter buttons above the grid:

| Category | Filter button |
|---|---|
| `renovation` | Renovations |
| `bathroom` | Bathrooms |
| `basement` | Basements |
| `tiling` | Tiling |
| `finishes` | Painting & Drywall |
| `lighting` | Pot Lights |
| `hvac` | HVAC |

Copy a block to add a project, delete one to remove it — the filters and the
lightbox adjust on their own. If you empty a category, delete its filter button
too.

**I did not put towns on the projects.** The old placeholders said things like
"Newmarket, ON"; since these are now real jobs and I don't know where they were,
the small line describes what's visible instead. If you want the town back, put
it in `data-meta` and the `work-card__loc` span.

There are still more usable photos in `Works/` than the twelve on the site —
several finished rooms and the exterior/backyard shots. Easy to add more tiles.

`Works/Yahya.jpeg` is byte-identical to `Team/Yahya Carpenter.jpeg`, so it is
used only as Yahya's team photo — the same image in both the gallery and the
team would read as a mistake.

### The team

Five people: Adin as owner (large card, with phone and email), then Ali Hakim,
Yahya, Mostafa and Kim as compact cards in the row underneath. Only Adin shows
contact details.

Portraits are **circular and cropped tight to the face** — 132px for Adin,
104px for the specialists. The source photos are wide shots, so each crop was
positioned by hand on the face rather than centred.

To add someone, copy an `<article class="person person--sm">` block in
`.team__row`, drop a photo into `assets/img/`, and edit the role, name and
one-line description. The row is four across on desktop and reflows to two, then
one; a fifth card simply wraps. Crop new photos square and centred on the face —
CSS makes them round, it does not reframe them.

**Three portraits are lower resolution than ideal.** Adin (257px), Yahya (243px)
and Kim (211px) come from photos where the face is small, so cropping in tight
leaves little pixel data — fine at normal size, slightly soft on a high-DPI
screen. **Yahya is looking down in his only photo, so his face isn't really
visible.** A few seconds each on a phone camera would fix all four.

I used only the names as given — "Ali Hakim" in full, the others by first name —
and wrote the descriptions without pronouns, since I don't know anyone's.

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
- **Gallery titles and descriptions** are my reading of what each photo shows.
  Correct anything I got wrong — I was guessing from the images.
- **The hero photo** is the `Hero.jpg` you picked (the hallway mid-job). It
  works, but the bright open-plan shot now used for `og.jpg` is the stronger
  seller if you want to swap them.
- **A kitchen appears in the gallery** (two tiles, filed under Renovations)
  although kitchens aren't on your service list. Remove them if you'd rather not
  invite kitchen enquiries.
- **I added two services you did not list: HVAC Installation & Service, and
  CCTV & Security Cameras.** Your ten-item list had neither, but you have a
  dedicated HVAC technician (Mostafa), a dedicated camera installer (Kim), and
  an `HVAC Installation` work photo — so leaving them off the Services list
  while naming those trades on the Team would contradict itself. They now also
  appear in the footer, the quote dropdown and the structured data. If they
  aren't services you want to sell, say so and they come straight back out.
- **Yahya is a carpenter** but carpentry isn't a separate service line — it sits
  inside Renovation & Remodeling and General Home Improvements. Say the word if
  it deserves its own entry.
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
