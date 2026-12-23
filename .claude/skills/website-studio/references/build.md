# How the site is built

**Stack:** Next.js App Router, TypeScript, one plain `globals.css` with tokens, `@fontsource-variable` fonts, `embla-carousel-react` + autoplay + fade, `motion`.

```
app/layout.tsx        header, footer, MotionProvider, scroll progress, WhatsApp button
app/page.tsx          home sections
app/<page>/page.tsx   each with metadata
app/components/       Header, Footer, HeroSlider, Motion (Reveal), Blocks (PageHero, Cta)
lib/site.ts           company facts, navigation, services, sample data in one place
public/brand|images|video, public/CREDITS.md
docs/                 analysis, plan
```

**Home order:** hero slider, trust strip, who we are, services, products or featured offer, work, why us (with video), process, testimonials (hidden while empty), final call to action.

**Components to copy** from `assets/components/`: `HeroSlider.tsx` (edit the `slides` array; needs the slider CSS in `assets/slider.css` and `.btn`, `.wrap`, `.kicker` styles) and `Motion.tsx`.

**Details that matter**
- Sticky header; full nav collapses to a menu below about 1280 px when there are many links.
- Slider: crossfade, slow zoom, staggered text, progress bars, swipe, pause button, starts paused for reduced motion, only the first slide has the h1.
- `Reveal` wrappers on headings and cards, with a `<noscript>` override so content shows without JavaScript.
- Floating WhatsApp button: hide it while the menu is open and keep it clear of slider controls.
- Before a backend exists, a contact form can open WhatsApp with the message filled in; say so under the button.
- Unbuilt pages get a friendly "coming soon" `not-found.tsx` with a phone number.
