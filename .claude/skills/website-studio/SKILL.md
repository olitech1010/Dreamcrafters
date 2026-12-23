---
name: website-studio
description: Plan and build a premium business website the way Dream Crafters Designs was built - study similar sites with screenshots, plan in approved steps, make a logo, source stock and generated imagery without faces, build with Next.js and motion, run SEO and QA, commit and push as you go, using specialist sub-agents. Use whenever the user wants to create, plan, redesign or clone-the-structure-of a website or landing page for a business or client, shares a reference site or a website brief, or says "build a website for this company", even if they do not name this skill.
---

# Website studio

A repeatable way to take a brief (and optionally a reference site) to a finished website, in steps the client approves.

## Ground rules (and why)

- **Build one step, then stop for approval.** The owner does not want everything built at once; early feedback on look and feel is cheap, rework across ten pages is not.
- **A reference site is for structure and patterns only.** Never copy its text, images, logo or layout pixel for pixel. Write down what to adopt and what to do better.
- **Commit and push at the end of every step** (and after each accepted change), on the branch you were given. No pull request unless asked.
- **People in images reflect the client's market** (for a Ghanaian business, Black professionals) and **show no faces**: hands, backs, distance.
- **Stock first, generate only what stock cannot give.** Generation costs the user's credits; say which tool you used.
- **Never pass off placeholders as real.** No invented testimonials, prices, project history or client names. Label samples and illustrative photos, and hide sections that have no real content.
- **Ask for brand colours if the brief has none, and let the latest instruction win** over the brief. For dark brands use a soft charcoal (about #1A1A1D), not pure black; it reads as premium.
- **Phones get a light hero**: headline and two buttons only. Hide the eyebrow and paragraph.

## Workflow

1. **Intake.** Read the brief. Collect: company name, location, phones, email, socials, services, pages, store/payment needs, brand colours, existing logo. List what is missing; keep going with clearly marked placeholders.
2. **Research.** Screenshot the reference and 2-3 similar sites on desktop and phone with `scripts/capture.js`. Look at the images. Write `docs/01-reference-analysis.md` (structure, adopt, avoid) and send the screenshots to the user.
3. **Plan.** Write `docs/02-implementation-plan.md` from `references/plan-template.md`: decisions, sitemap, steps with status, what the client must supply.
4. **Brand.** Draw 4 logo marks using an icon people recognise for the industry (construction: crane, roof, buildings), render them side by side, pick one, then build files with `scripts/logo.js`. If the client has an approved logo, use it unchanged.
5. **Media.** See `references/media.md`.
6. **Build step 1:** design tokens, header, footer, home with a 3-slide auto-playing hero and scroll animation. See `references/build.md`; reuse `assets/components/`.
7. **SEO and content pass**, then **QA** with `scripts/check.js`. Fix what it finds and look at the screenshots yourself.
8. **Commit, push, show** screenshots (and a short screen recording when motion matters). Ask for approval of the next step.
9. Repeat steps 5-8 for each later step in the plan.

## Sub-agents

The user wants specialists on this work. Briefs are in `agents/`. To use one, start a sub-agent with the brief's text plus the project facts it needs (it starts with no memory of this chat). If you cannot spawn sub-agents, work through the same briefs yourself.

| Brief | When | Writes |
|---|---|---|
| `agents/researcher.md` | step 2 | `docs/01-reference-analysis.md` |
| `agents/content-writer.md` | before building each step | `docs/content/<page>.md` |
| `agents/seo.md` | after content, again after build | `docs/seo.md`, metadata fixes |
| `agents/media-curator.md` | step 5 | images, `public/CREDITS.md` |
| `agents/builder.md` | only for large independent pages | page files |
| `agents/qa-reviewer.md` | end of every step | findings list |

Run research, content and SEO keyword work in parallel; they do not depend on each other. Keep design decisions, the shared stylesheet and git in the main session so two agents never edit the same file. Check each result before using it.

## Scripts

Run them from a folder that has `playwright` available. `scripts/logo.js` also needs `opentype.js@1` and an `@fontsource` package.

- `node scripts/capture.js <outdir> <url> [url...]` - desktop and phone screenshots
- `python3 scripts/sheet.py <folder> <out.png>` - contact sheet for choosing images
- `python3 scripts/media.py manifest.json <public-dir>` - download, resize to WebP, record credits
- `node scripts/logo.js logo.json` - SVG lockups and favicon with text converted to paths
- `node scripts/check.js <base-url> <outdir> / /about ...` - overflow, broken images, errors, SEO tags, screenshots
