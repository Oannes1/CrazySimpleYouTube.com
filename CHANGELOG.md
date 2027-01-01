# Changelog

Newest first. One entry per working session. Plain language, no dashes.

## 2027-01-01 | Footer links to Crazy Simple Press

**Why**
- Aaron: "implement the plan" (the Crazy Simple Press search plan). The imprint's new site is live and nothing here linked to it.

**Done**
- "More from Aaron" in the footer has a fourth card for Crazy Simple Press. The row is two across on tablets and four across on desktop.

**Left open**
- The home page data names Haymaker Publishing as the book's publisher, and bookseller listings name others. Aaron to say which is right.

## 2026-12-28 | The community door is open: Start 30 Days Free

**Why**
- The community is open and gives 30 days free, but this site still offered a waitlist and a book bonus that has closed.

**Done**
- /community and the home page: the waitlist forms are now "Start 30 Days Free" buttons to community.aaroncuha.com/join, with the full terms beside them.
- /community: the "3 Months Free" box for book buyers is gone.
- Live calls are now two a month, first and third Monday. The page said Thursdays at 10am.
- Removed founding pricing and the line that sold YouTube management as a service on /community.

**Left open**
- "YouTube Management" is still a step on the home page.

## 2026-12-28 | No free calls anywhere on the site

**Why**
- Aaron: "there are no free calls scan the entire website".

**Done**
- /work-with-me: "Discovery Call" is gone. Every button names the $497 audit. The FAQ no longer says prices are shared on a call.
- /vault, its form and its thank you page: removed the free 2 hour Zoom "in late June 2026". The date passed six months ago and the page still promised it.
- /api/vault no longer sends Brevo template 107, which confirmed that call. Book buyers still get the book-buyer tag and list 32.
- /api/subscribe no longer sends Brevo template 105, which promised a 30 minute discovery call. The form that used it was on no page and is deleted.
- /privacy: "discovery call" is now "paid session".

**Left open**
- The Vault PDF cover still says "BOOK A STRATEGY CALL" with no price. Its generator is outside this repo.
- Waitlist, book bonus and done for you wording. See the conversion plan.

## 2026-11-10 | Viral Video Vault PDF: cover now fits on page 1

**Why**
- The cover ran long. Page 1 ended at "Coach Aaron Cuha" and the next four lines
  (the coach title line, the two site links, the strategy call link and the social
  handles) sat alone at the top of an otherwise blank page 2.

**Done**
- `public/pdfs/top-25-viral-blueprints.pdf` rebuilt with tighter cover spacing. The
  whole cover is on page 1 and "HOW TO USE THIS PLAYBOOK" starts page 2.
- Spacing only. No wording changed anywhere, including the last page. The cover has
  the same lines in the same order, and all three cover links still click through.
- Page count is now 107 (was 108). Old pages 3 to 108 match new pages 2 to 107 in a
  page by page text comparison. All 82 links in the document are still there. The
  table of contents has no page numbers, so nothing else depends on the count.
- What moved: the gap above "CRAZY SIMPLE YOUTUBE" (60pt to 18pt), the gap under the
  subtitle (36pt to 12pt) and the gap under "DEPLOYABLE VIRAL BLUEPRINTS" (112pt of
  filler to 36pt). Top and bottom white space on the cover now match.
- Same file also replaced in the book folder (old one archived as V5), both Drive
  copies and the community library. The generator stays out of this repo because
  the repo is public.

**Left open (waiting on Aaron)**
- This closes the cover item in the entry below. The other three items there are
  still open.
- The MASTER (50 blueprints) and TOP 10 documents for Listing Velocity clients have
  the same four line cover overflow. They were left alone on purpose. They are not
  served from this site.

## 2026-11-10 | Viral Video Vault email and PDF cover made right for any signup

**Why**
- Aaron wants to use the Vault as a lead magnet on the website. Both the delivery
  email and the PDF cover were labeled for the Listing Velocity cohort.

**Done**
- Brevo template 106 ("Your Viral Video Vault is here."), changed live through the
  Brevo API. Two edits only:
  - Top label "LISTING VELOCITY COHORT" now reads "CRAZY SIMPLE YOUTUBE".
  - The P.S. about the book buyer bonus call is replaced with: "These blueprints go
    hand in hand with my book, Crazy Simple YouTube. If you do not have it yet, grab
    it on Amazon." (links to the Amazon listing).
  Subject, sender, body, button and the PDF link are unchanged.
- `scripts/create-vault-templates.js` carries the same two edits so the repo copy of
  the template matches what is live in Brevo.
- `public/pdfs/top-25-viral-blueprints.pdf`: the cover line "FOR LISTING VELOCITY
  CLIENTS" is removed. Still 108 pages. A page by page text comparison shows page 1
  as the only page that differs. The MASTER and TOP 10 documents keep that line.

**Left open (waiting on Aaron)**
- The book checkbox on /vault, `/vault/thank-you` and Brevo template 107 still promise
  a 2 hour live Zoom in "late June 2026".
- `/vault/thank-you` and the last page of the PDF still list the old coaching tiers
  and "YouTube Management".
- The form still tags every signup `VAULT_SOURCE: session-6-2026` and `cohort-2026`.
  A new website lead magnet form should send its own source.
- The PDF cover runs four lines past the first page (title line, site links, call
  link, handles land alone on page 2). That was true before today.

## 2026-11-10 | Viral Video Vault PDF: founder line corrected

**Done**
- The last page of `public/pdfs/top-25-viral-blueprints.pdf` read
  "Founder: Crazy Simple YouTube, Got Coach?, Planety Posts, Mountain Builders".
  "Got Coach?" is a retired brand and "Planety Posts" is a misspelling. It now
  reads "Founder: Crazy Simple YouTube, Planet Posts, Mountain Builders".
- Nothing else in the document changed. Still 108 pages. A full text comparison
  of the old and new PDF shows that one line as the only difference, and it sits
  on page 108.
- This is the file emailed to every /vault opt-in by Brevo template 106. The
  template links to the file by URL, so it needed no change and was not touched.
  No email was sent.
- Checked the other 53 PDFs and both Word files under `public/` for the same two
  strings. No other hits.

**How this PDF is built (it was not documented anywhere before today)**
- It is not generated inside this repo. A Python script builds a Word file, and
  LibreOffice on the Mac converts that Word file to PDF.
- The script and its data live in AaronOS, outside this repo, at
  `01_BOOKS/Crazy_Simple_YouTube/Viral Video Master Playbook/_generator/`.
  Rebuild steps are written at the top of `build_doc.py` in that folder.
- Keep that folder out of this repo. This repo is public, and the data file
  holds all 50 blueprints, not only the 25 that are given away.
- Convert on the Mac, not in a Linux sandbox. The Mac has the real Georgia and
  Arial fonts. A sandbox swaps in other fonts and the line breaks move.

**Files touched**
- `public/pdfs/top-25-viral-blueprints.pdf` (replaced)
- `CHANGELOG.md` (new)

**Left open**
- The same founder line is still in two sister documents that this site does
  not deliver: the 50 blueprint master and the Top 10 quick start, both in the
  AaronOS folder above. The script is fixed, so the next rebuild corrects them.
- The same back page still lists GROW, SCALE and YouTube Management. The site
  retired that ladder. Left alone pending Aaron's call on the wording.
- The community document library holds an unpublished draft copy of this PDF
  tagged needs-review. It can now be swapped for the corrected file and
  published.
