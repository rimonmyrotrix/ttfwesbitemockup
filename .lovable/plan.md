# Apply GT Website Copy + Refine Tone

Copy-only refresh across `src/pages/Index.tsx`. No layout redesign, no new assets, no medical claims. Light ivory background stays. Deepsea Moss / Dark Blue remain emotional anchors (founder card + subscription + final CTA only).

## 1. Hero (lines ~140–229)

**Spacing fix:** sticky header is `h-16 sm:h-20`. Hero currently uses `py-12 lg:py-6` which crops the headline below the nav. Add top padding so the eyebrow + H1 clear the sticky bar on all breakpoints.
- Section: keep `lg:min-h-screen` but use `pt-8 sm:pt-10 lg:pt-12` on the inner container (replacing `py-12 lg:py-6` with `py-8 sm:py-10 lg:py-12`).
- Headline block bottom margin reduced to `mb-5 lg:mb-6` so the image column still fits inside one viewport.

**Copy swaps (exact strings from brief):**
- Eyebrow → `Premium Wellness · Caribbean-Inspired Ritual`
- Headline → `Wildcrafted sea moss, made for your daily ritual.` (keep italic span on "made for your daily ritual.")
- Subcopy → `One daily scoop of fruit-forward Sea Moss Gel to support energy, gut health, skin, immunity, and overall wellness.`
- Proof line → `As seen on Shark Tank. Founder-led. Trusted by over 1M customers.`
- Primary CTA → `Shop Sea Moss Gel`
- Secondary CTA → `Find Your Flavor` (was "Take the Quiz")
- Benefit line → `92 minerals per serving · Real fruit flavours · No complicated routine`
- Trust chips → `4.9/5`, `1M+ served`, `500K+ community` (already match)

**Hero Shark Tank card:**
- Badge → `As Seen on Shark Tank` (already correct)
- Headline → `From a family ritual to national TV.`
- Link label → `Meet the founder`

**Tone trim:** drop headline from `text-6xl` to `text-5xl` on `lg` so it feels more elegant and fits cleanly under the nav. Subcopy `text-base sm:text-lg` → `text-base` (slightly smaller, cleaner).

## 2. Product grid (lines ~278–299)
- Eyebrow → `Shop the collection` (keep)
- Headline → `Five flavours. One simple daily ritual.`
- Body → `Choose the flavour that feels easiest to enjoy. Each jar is made to fit into the routine you already have.`
- Reduce `text-5xl` → `text-4xl` on `sm` for elegance.

## 3. Quiz (lines ~301–313)
- Headline → `Find your flavor in 30 seconds.` (already matches)
- Body → `Answer 4 quick questions about your goals and taste. We'll match you to the right jar.` (matches)
- CTA → `Find Your Flavor`

## 4. Founder section (lines ~333–360)
- Eyebrow → `Our founder` (keep)
- Headline → `Rooted in family, built for real life.`
- Body (replace both paragraphs with two new ones):
  1. `Alexio Gibson grew up with sea moss as part of everyday life. Long before it became a wellness trend, it was something passed through family, routine, and tradition.`
  2. `He built The Transformation Factory to make that ritual easier to start and easier to repeat. No complicated reset. No confusing routine. Just Sea Moss Gel made for real daily use.`
- Reduce headline `text-5xl` → `text-4xl`.

## 5. Subscription (lines ~362–386)
- Headline → `Your routine, on autopilot.`
- Body → `Set your cadence and keep your routine stocked. Skip, swap, or cancel anytime.`
- Reduce `text-5xl` → `text-4xl`.

## 6. Reviews (lines ~404–427)
- Headline → `Made for routines customers come back to.`
- Keep star row + count line.
- Reduce `text-5xl` → `text-4xl`.

## 7. Bundles (lines ~429–448)
- Headline → `Mix 3 jars. Build your routine.`
- Body unchanged.
- Reduce `text-5xl` → `text-4xl`.

## 8. Final CTA (lines ~486–502)
- Headline → `Start simple. Stay consistent. Let the routine do the work.` (replaces the multi-line "One scoop. Every morning." block)
- Primary CTA → `Choose My Sea Moss Gel`
- Secondary CTA → `Take the Quiz`
- Reduce `text-6xl` → `text-5xl` for elegance.

## 9. Global tone trims (copy-adjacent only)
- Replace large `text-5xl`/`text-6xl` h2s with `text-4xl sm:text-5xl` so the page reads less "supplement ecom," more elegant editorial.
- Leave color tokens, gradients, dark sections, and component structure untouched.

## Compliance
- No cure/heal/treat/prevent/guaranteed/detox/disease language introduced.
- "92 minerals", "1M+ customers", press logos, "4.9 / 5 from 12,400 reviews", pricing — all retained as-is.

## Files
- `src/pages/Index.tsx` — only file edited.
