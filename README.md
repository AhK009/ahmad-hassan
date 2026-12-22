# Ahmad Hassan — Video Editor

Personal portfolio website of Ahmad Hassan, a video editor from Pakistan
with 6 years of experience, including 3 years with an agency.

- **Live site:** https://ahk009.github.io/ahmad-hassan/
- **Stack:** plain HTML, CSS and JavaScript — no build step, hosted on GitHub Pages.
- **Sections:** Home, About, Services, Portfolio (filterable), Testimonials, Contact.
- **Portfolio:** 13 projects, filtered by Documentary / Long Form / Short Form / Commercial. Videos are hosted on Google Drive and play in a preview modal. Thumbnails are real frames extracted from the videos (`assets/thumbs/`). The grid shows 6 featured projects first, with a "Show all 13 projects" button.
- **Contact form:** submits via Web3Forms (FormData POST to api.web3forms.com/submit) to ahmadhassan.freelancing@gmail.com. No activation step. Confirmed delivering on 2026-12-18.

## Design (v3, Dec 2026)

Premium minimalist redesign per Ahmad's brief: strict black `#0A0A0A` /
grey `#171717` / `#292929` palette with muted gold `#C5A059` used sparingly.
Manrope headings + Inter body. No marquee, cursor effects, floating chips,
timeline, glow or auto-rotating carousel. Subtle fade-in reveals only,
respecting `prefers-reduced-motion`.

## Refinements (v3.1, Dec 2026)

Per Ahmad's review of the v3 preview:

- Hero photo capped at 520px tall on desktop (4:5 crop, no stretch) and
  shorter on mobile (4:3, max 300px). Subtle loop motion added behind the
  hero at ~50% opacity: scrolling outlined-text marquee, a mini editing
  timeline with a sweeping playhead, and a slow-fading gold glow behind
  the photo. No cursor effects or floating chips.
- About is now two columns: a 9:16 video on the left (autoplays muted and
  loops, with a sound on/off toggle) and the text on the right.
- Services: each card has a bottom-right arrow linking to the contact form,
  a gentle hover lift, and a fifth card "AI Editing / Automation" (also an
  option in the form's project-type dropdown).
- Portfolio: a "Show Portfolio" / "Hide Portfolio" toggle on mobile only
  (grid starts collapsed on mobile, always visible on desktop), plus
  comfortable mobile side margins.
- Testimonials are an auto-rotating carousel again (one at a time, 5s loop,
  dots + arrows, pauses on hover).
- Contact form gained an optional "WhatsApp Business Number" field.

## Files

- `index.html` — the whole single-page site
- `styles.css` — dark & grey theme with muted gold accents
- `script.js` — nav, reveals, portfolio filters, show-all, mobile portfolio toggle, about-video sound toggle, testimonial carousel, video modal, form
- `portrait.jpg` — Ahmad's portrait photo (hero, 900×900)
- `assets/intro.mp4` — Ahmad's captioned creator-introduction video (720×1280, 9:16) playing in the About section. **To swap in a final intro video, replace this file with the new one keeping the same name and path** (`assets/intro.mp4`); also replace `assets/intro-poster.jpg` with a frame from the new video.
- `assets/intro-poster.jpg` — poster frame for the About video
- `assets/thumbs/` — thumbnails extracted from the actual portfolio videos
- `assets/premiere.svg`, `assets/aftereffects.svg`, `assets/davinci.svg` — tool logos (shown monochrome via CSS)

## Change back to v3.1 hero (Dec 2026)

Per Ahmad's review: the v3.1 hero was the best version, so the site was
changed back to it — moving-text marquee and the clip-style editing
timeline with the sweeping playhead are back in the hero background, the
sticky "window" photo effect and the single-line timeline from v3.2 are
gone, and the hero is compact again (no extra vertical space). Kept from
v3.2: the circled arrow buttons on the service cards, and the availability
pill at the top of the hero text (as in v3.1). The v3.2 files are backed
up at ~/workspace/ahmad-hassan-website-v32-backup/.

## Timeline fill + pill on photo (Dec 2026)

Per Ahmad's screenshots of the timeline bar: the clip timeline now starts
empty and its clips appear one by one as the gold playhead sweeps past
them, then everything resets to an empty bar and the loop repeats
(~8s cycle, JS-driven, pauses off-screen, all clips visible under reduced
motion or without JS). The "Available for new projects" pill is back on the
photo, bottom-centre, inside the photo frame.

## Second marquee (Dec 2026)

Per Ahmad: a second moving-text line below the first, with different text
(the tools: Premiere Pro / After Effects / DaVinci Resolve), scrolling in
the opposite direction, with a small gap between the two lines. Same giant
outlined style as the first marquee; mobile position adjusted to match the
smaller font.

## Video player fix + more tools (Dec 2026)

Per Ahmad's mobile screenshot of the video modal: the player was broken
for vertical videos — the iframe was sized directly, and on mobile the
browser resolved its width to the full modal width while capping the
height, leaving a wide short black box with the video squeezed into it.
Fixed by wrapping the iframe in a `.modal-video` container that carries
the sizing (16:9 for landscape, 9:16 at up to 72vh for vertical, centred)
while the iframe fills it exactly; the overlay can also scroll on short
screens. Also added six more tools alongside Premiere Pro, After Effects
and DaVinci Resolve: Photoshop, Blender, Framer, Midjourney, ChatGPT and
Kick AI — in the tools marquee and in the About tools list.

## Tool logos for all nine tools (Dec 2026)

Per Ahmad: the six tools added without logos (Photoshop, Blender, Framer,
Midjourney, ChatGPT, Kick AI) now have logos in the About "Tools I edit
with" list, alongside Premiere Pro, After Effects and DaVinci Resolve.
Logos are local files in assets/ (photoshop.svg, blender.svg, framer.svg,
midjourney.svg, chatgpt.svg, kickai.svg), sourced from Simple Icons
(Photoshop, Blender, Framer, OpenAI/ChatGPT, Kick) and Wikimedia Commons
(Midjourney Emblem); like the other three they render grayscale via the
site's CSS. Note: the Kick AI logo is Kick's brand mark — if Kick AI is a
different product, it should be swapped.
