# Project scoping tool — prototype

A clickable prototype of a four-step estimator for the site: the visitor
describes their project, confirms a feature list, and gets a scope and a
price range. Open `index.html` in a browser. Nothing is installed, nothing
is sent.

Built 9 Nov 2026. Not wired into the app yet.

## What is real and what is not

| Real | Faked |
|---|---|
| The whole flow, every interaction, the animations | The extraction step — a keyword matcher stands in for a model |
| The pricing arithmetic, hour bands, multipliers | `RATE` and the hour bands are placeholders |
| The brief that would be generated | Nothing is stored or emailed |

The matcher is deliberate. It lets the flow be judged without pretending the
AI half is built.

## The decisions worth keeping

**The model must never produce the price.** Free text goes in, a structured
feature list comes out, and a plain lookup table turns features into hours
and hours into money. That keeps the numbers consistent for the same inputs,
explainable line by line, tunable in one object, and impossible to
hallucinate.

**Step 3 is the whole design.** The matcher proposes, the visitor confirms.
A wrong guess is untickable, so a bad extraction costs nothing, and watching
someone tick a box you did not suggest is real information.

**The AI is an enhancement, never a dependency.** If the model is down, skip
the pre-ticking and show the plain checkbox list. A lead-capture form that
dies with a model timeout is worse than no form.

**Estimate, not a quote** — said before they start, on a pill above the
figure, in the figure's caption, in the arrival popup, and in the copy of
the brief. A line on a web page sets expectations; the written proposal is
what actually holds.

## Setting the real numbers

`RATE` and the `h: [min, max]` bands at the top of the script are the only
numbers that decide price. Fill them from finished projects, not guesses:

1. Hourly floor = monthly target ÷ **billable** hours. Billable is roughly
   55-65% of hours worked; dividing by hours worked understates the rate by
   about 40%.
2. Reconstruct real effort from past repos (`git log --reverse --format=%ad`
   for the span, plus what the pace actually was).
3. Keep wide bands wide. The spread is the risk, and averaging it away means
   eating the difference.
4. Record actual hours against the quote after each project and correct the
   table. That feedback loop is the reason the pricing lives in code.

Two decisions still open: whether clients see rupee figures at all, and
whether the rate card serves local clients or Upwork clients. One table
cannot serve both honestly.

## If it gets built for real

| Piece | Where it goes |
|---|---|
| `POST /api/scope` | The existing Cloudflare Worker |
| `briefs` table | D1, beside `enquiries` |
| Rate limiting | Reuse the existing `rate_limits` table |
| Notification | Resend, already wired |
| Review screen | `/admin`, already behind Cloudflare Access |
| Grounding data | `projects.js` and `faq.js` straight into the prompt; no vector DB |
| Page | `/estimate` — also a third indexed URL, which the SEO notes asked for |

Phase it: the flow plus the pricing table first with no AI at all (already
useful), then the extraction, then the admin list and drop-off tracking.
