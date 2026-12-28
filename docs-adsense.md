# Google AdSense — setup for Ryan (code is done, account is yours)

The site is **AdSense code-ready but unconfigured**: with no env vars set,
players see the existing house promo ("Go Premium — $5 once") exactly as
before, `/ads.txt` returns a plain-text 404 explaining that, and no Google
script, meta tag, or cookie is added. Nothing below is live until you set
env vars in Vercel and redeploy. Premium players never see ads and never
load the AdSense script, configured or not.

## What the code does (already built)

- Two manual display units, in the existing house-ad slots only:
  - **Results banner** — results screen, after the score panel.
  - **Post-Q4 interstitial** — on the chamber-4 review screen, dismissible
    with the existing "Dismiss ad" button.
  - Never during a timed question. Both are labeled "Ad". Do **not** turn
    on AdSense **Auto ads** (anchor/vignette/in-page auto placements) —
    Google would place ads outside these slots, including mid-question,
    breaking that guarantee. Manual units only.
- Each slot is configured independently: a slot with no slot-id env var
  keeps showing the house promo even if the other slot is live on AdSense.
  A malformed client/slot id is treated as unconfigured (house promo,
  `/ads.txt` 404) rather than sending Google garbage.
- `/ads.txt` is generated from the client id:
  `google.com, pub-<your digits>, DIRECT, f08c47fec0942fa0`.
- When a client id is set, the page head also gets a
  `google-adsense-account` meta tag (a site-ownership verification method)
  and a Google **Consent Mode v2 default-denied stub** scoped to the
  EEA/UK/Switzerland (sets no cookies, loads nothing). The stub is *not* a
  consent banner — step 5 below is still required.
- The privacy policy already discloses AdSense/third-party cookies, links
  Google Ads Settings, and explains EEA/UK consent. No edit needed when
  you switch ads on.
- Unfilled units (no ad available, ad blocker, pre-approval) collapse
  instead of leaving an empty labeled box.

## Env vars

| Variable | Value | Where it comes from |
|---|---|---|
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | `ca-pub-<16 digits>` | AdSense → Account → Account information → Publisher ID (add the `ca-` prefix) |
| `NEXT_PUBLIC_ADSENSE_SLOT_RESULTS` | numeric slot id | the results ad unit you create (step 6) |
| `NEXT_PUBLIC_ADSENSE_SLOT_INTERSTITIAL` | numeric slot id | the interstitial ad unit you create (step 6) |

These are public identifiers, not secrets — they appear in the page source
by design. Set them in Vercel on the **`the-hive-82xh`** project →
Settings → Environment Variables (Production; add Preview too if you want
to test on preview deploys). `NEXT_PUBLIC_*` values are baked in at build
time, so **every env change needs a redeploy** to take effect.

## Ryan's steps, in order

1. **Create the AdSense account** at adsense.google.com with your Google
   account. Requirements: 18+, one AdSense account per person (don't
   create a second if one exists), and you control the site. Complete the
   account/payment/tax information tasks on the AdSense homepage — site
   review won't start until required account tasks are done. Google may
   ask for identity verification (photo ID) and, later, mails a PIN to
   your address to verify before payouts.
2. **Add the site**: AdSense → Sites → Add site → `thehivemind.me`.
   Google offers verification by AdSense code snippet, meta tag, or
   ads.txt snippet. You don't paste any code by hand — the meta tag and
   `/ads.txt` are generated from the env var in step 3. Choose the
   **ads.txt** or **meta tag** method (not the code snippet; our script
   only loads inside ad slots, so a homepage code-snippet check may not
   see it).
3. **Set the client id first, slots later.** In Vercel (`the-hive-82xh`),
   set only `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-…` and redeploy. Check:
   - `https://thehivemind.me/ads.txt` shows your
     `google.com, pub-…, DIRECT, f08c47fec0942fa0` line.
   - The game still shows the house promo (slots unset = house fallback),
     so players see no empty ad boxes during review.
4. **Request review** in AdSense → Sites. Google says review "usually
   takes a few days, but in some cases can take 2–4 weeks." The site shows
   "Getting ready" until it flips to "Ready". Don't remove and re-add the
   site while waiting — that restarts the clock.
   - **Content risk, honestly:** AdSense rejects sites with too little
     original content, and a single-page game is borderline. What helps
     already: the game itself, How to play, Privacy, and Terms pages, and
     a real custom domain. If rejected for "low value content," the fix
     is real content pages (e.g. an About / How the scoring works /
     answer-archive page with genuine text), not filler or copied text —
     then request review again. There is no traffic minimum for AdSense.
5. **Turn on the consent message** (needed for EEA/UK/Swiss visitors):
   AdSense → Privacy & messaging → European regulations → create/publish
   the message for thehivemind.me, with the privacy policy URL
   `https://thehivemind.me/privacy`, and enable the "Do not consent"
   option so declining is as easy as consenting. Google requires a
   certified CMP (its own counts) for personalized ads in those regions;
   without it those visitors get non-personalized/limited ads or none.
   Our code's default-denied stub works with this message; the message
   sends the consent update.
6. **After the site is "Ready," create two ad units**: AdSense → Ads →
   By ad unit → Display ads. Create `hive-results` and
   `hive-interstitial`, both **Responsive** size. From each unit's code,
   copy only the numeric `data-ad-slot` value — do not paste Google's
   HTML snippet anywhere; the site generates the unit markup itself.
7. **Set the slot env vars** in Vercel (`the-hive-82xh`):
   `NEXT_PUBLIC_ADSENSE_SLOT_RESULTS=<hive-results slot id>` and
   `NEXT_PUBLIC_ADSENSE_SLOT_INTERSTITIAL=<hive-interstitial slot id>`,
   then redeploy.
8. **Verify live** (in a private/incognito window, not logged into
   premium): play through chamber 4 → dismissible labeled ad on the
   review screen; finish → labeled ad on results; no ad during any timed
   question. Confirm `/ads.txt` still shows your line, and in AdSense →
   Sites the ads.txt status becomes "Authorized" (this can lag days
   behind; "Not found" right after deploying is normal). First real ads
   can take a few hours to start filling after approval + slot setup.
   **Do not click the ads to test them** — see policies below. Seeing the
   unit render (or collapse when unfilled) is enough.

## Policies that can get the account banned (the short list)

- **Never click your own ads**, and don't ask friends/family to. Google
  detects this as invalid traffic; it's the fastest way to lose the
  account and any unpaid balance. Same for refreshing pages to inflate
  impressions.
- **No incentivized traffic**: no "click the ad to support us," no
  rewards for viewing/clicking, no traffic exchanges, bots, or paid
  click/view schemes. Normal sharing of the game link is fine.
- **No misleading placement**: ads must not look like game buttons or
  content. Our slots are labeled "Ad" and kept away from answer controls
  — keep it that way if placements ever change; don't add Auto ads.
- **Don't modify Google's ad code** beyond the generated unit attributes
  the site already sets, and don't hide ads in ways that still generate
  impressions (premium hiding is fine — no ad is requested at all).
- Keep the site policy-clean: original content, no copyrighted text/
  images you don't have rights to, privacy policy kept accurate.
- Payouts: Google pays monthly once your balance reaches **$100** (and
  identity/address/tax verification is complete), around the 21st–26th
  for the prior month. Below $100 it just rolls over.

## Realistic revenue (estimates, not promises)

Casual-game display ads are low-RPM inventory. A reasonable planning range
is **~$1–$5 per 1,000 ad impressions** (US-heavy traffic toward the top,
international/mobile toward the bottom; your mileage will vary a lot).
Each finished game shows at most 2 impressions (post-Q4 + results), and
not everyone finishes, so figure ~1.5 impressions per player who starts:

| Players/day | Impressions/day | Est. revenue |
|---|---|---|
| 100 | ~150 | ~$0.15–$0.75/day (~$5–$20/mo) |
| 1,000 | ~1,500 | ~$1.50–$7.50/day (~$45–$225/mo) |
| 10,000 | ~15,000 | ~$15–$75/day (~$450–$2,250/mo) |

At small scale the $5 Premium tier likely out-earns ads per player, and
the house promo doubles as the Premium pitch — that's why unconfigured
slots keep showing it. AdSense is worth switching on once traffic is
steady; it is not rent money at hundreds of players a day.

## Alternatives, briefly (thresholds checked Dec 2026 — recheck before applying)

- **Journey by Mediavine** — entry tier for smaller sites: ~5,000
  sessions/month from eligible countries (US/UK/CA/AU/DE/FR/NL), domain
  4+ months old, GA4 connected. First realistic upgrade from AdSense.
- **Raptive** — 25,000 pageviews/month (≥50% US/UK/CA/AU/NZ below 100k
  pageviews), domain 6+ months, original long-form content expected —
  a game page may not fit their content model.
- **Mediavine (main)** — gated on ~$5,000/year existing ad revenue, not
  traffic.
- **Ezoic** — now ~250,000 monthly active users for new sites (small
  sites only via a selective Incubator); no longer the small-site option
  it used to be.

All of them take over ad placement to varying degrees — any switch needs
the same "never during a timed question, premium sees nothing" rules
re-checked in their setup.

## Troubleshooting

- **`/ads.txt` 404s with an explanation** → client id env var unset or
  malformed in that deployment; set it and redeploy.
- **House promo still showing after setting env vars** → you didn't
  redeploy after the env change, or that slot's id is unset/malformed
  (slots fall back independently), or you're premium in that browser.
- **Empty space / unit collapses** → site not "Ready" yet, ads not
  filling yet (give it hours), ad blocker, or EEA visitor who declined
  consent. Collapsed is the designed behavior, not a bug.
- **Ads.txt status "Not found"/"Unauthorized" in AdSense** → confirm the
  live `/ads.txt` line matches your publisher id exactly, then wait;
  Google recrawls on its own schedule and low-traffic sites can take
  days to update.
- **Site rejected** → read the reason in AdSense → Sites; fix that
  specific thing (usually content depth), then request review again.
  Don't create a second account.
