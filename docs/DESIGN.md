# Publications update

Update the existing academic homepage using its Jekyll, Kramdown and Sass stack.
Preserve the existing typography, graphite links, white image backgrounds, thin dividers,
260px thumbnails and the existing stacked mobile layout. Cap thumbnails at 260px
even in the narrow preview so the figures do not expand to fill the screen.

## Content and components

The user is a fourth-year Software Engineering undergraduate. The bilingual
opening paragraph and eyebrow list LLM agents, agent safety, and generative vision
as the current research interests, without the previous narrower topic list.
Use one concise paragraph in each language with no bold text. Retain the degree,
university, supervision, internship, research interests and Fall 2027 MPhil search.
Link the three mentors’ names directly to their Google Scholar profiles instead
of repeating parenthetical “Google Scholar” labels.

Reuse the local `.paper-box`, `.paper-box-image`, `.paper-box-text` and `.paper-links`
components. Add EXAM and ForestBench before NGM-RAG, newest first. Each entry has a
linked diagram, official title, complete author list with Ziwen Li emphasized, arXiv
and PDF links, and a short bilingual summary. Label both as arXiv preprints (2026).
Remove their two superseded manuscript rows and obsolete translation keys.
Remove the News section. Use matching badges for all three papers, in order:
`Under ARR`, `Under WWW`, and `WISA`. Follow the user-supplied publication-list
reference only for the rectangular ribbons with white serif text. Use the
burgundy background (`#8a3045`) per the user's December 2, 2026 color preference. Keep
them compact: 12px type, 3px by 8px padding, positioned 6px from the top and 4px
beyond the left edge. Retain the original white thumbnail frame and thin border,
with no added padding, gray background or shadow. Preserve complete diagrams and
the existing page typography and spacing; allow text to wrap within its column.

## Images and accessibility

Use the two user-supplied PNGs unchanged: the society diagram belongs to EXAM;
the task/forest diagram belongs to ForestBench. Display the entire figure at its
natural aspect ratio with descriptive alt text, explicit intrinsic dimensions and
lazy loading. The image link gives readers access to the paper at full size.
Keep native link keyboard behavior and existing focus/hover styling; add no motion.

## Provenance and verification

The approved bilingual introduction places the internship in Prof. Haizhou Li's
research group, with Dr. Xueyi Zhang guiding the internship research. Prof. Li's
IEEE Fellow title and Scholar URL (`https://scholar.google.com/citations?user=z8_x7C8AAAAJ&hl=en`)
are listed on his personal homepage, https://www.colips.org/~eleliha/ (checked
2026-10-25). Preserve Scholar links for all three researchers.

The bilingual introduction identifies Dr. Xueyi Zhang as the user's internship
mentor and a Postdoctoral Research Fellow at NUS. The mentoring relationship is
user-supplied. Affiliation and title were checked against NUS Computing's people
directory (https://www.comp.nus.edu.sg/cs/people/) and the ICASSP session organizer
biography (https://github.com/icassp2027-ss-ai-safety/icassp2027-ss-ai-safety.github.io/blob/main/index.html).
Preserve Prof. Xianfeng Han's supervision and Scholar link, the CUHK-Shenzhen
internship, and the Fall 2027 MPhil search.
Xueyi Zhang's Scholar URL (`https://scholar.google.com/citations?user=-hFq7VAAAAAJ&hl=en`)
is linked from https://www.alphaxiv.org/zh/@xueyi-zhang. The public profile matches
his NUS affiliation and publications; direct automated Scholar access returned 403.

Titles and author order: https://arxiv.org/abs/2610.19863 and
https://arxiv.org/abs/2608.08605 (checked 2026-10-23).
No external components or dependencies added. Verify rendered desktop/mobile layout,
all new links and images, and English/Chinese switching.

## White, graphite and burgundy palette — December 2, 2026

The user requested a pure white background and removal of the green theme.
The user selected “Graphite × Burgundy” after comparing ten palette previews.
This supersedes the earlier teal and all-blue palettes. The visual direction is an academic
reading page: graphite headings and links, neutral gray body copy, and burgundy
conference labels and interaction feedback. Readers should first identify
the researcher and then browse the publication list; desktop is the primary
layout, with the existing stacked arrangement retained on phones.

Reuse the current typefaces, profile image, research diagrams, and content.
Use the shared `$site-*` Sass tokens: white canvas, `#27313b` headings and links,
`#374151` body text, `#606b7a` secondary text, `#8a3045` conference ribbons
and hover state, and neutral gray borders. `$site-venue` separates conference
labels from `$site-accent` links; titles and labels must not share one color. Remove the grid background,
orange accents, and doubled section separators. Passive profile metadata uses
plain text; paper links have lightly outlined controls. Preserve diagram borders
and the compact rectangular conference ribbons.

Language switching, paper links, and mobile navigation remain the main controls.
Use visible graphite keyboard focus and short color transitions, without new entrance
or scroll animation. Mobile paper links and navigation controls have 44px targets.

Visual review: keep the profile hierarchy and publication layout; use neutral gray
for passive award years and experience dates so they do not resemble links.
Desktop/mobile checks passed for overflow, publication images and bilingual
switching. The pre-existing optional Scholar statistics CDN returned 404 during
preview; no citation data or business logic changed in this palette update.

Author emphasis: Ziwen Li uses the dedicated `$site-author` token (`#4c6684`,
muted blue) in all five publication author lists. Preserve author order and equal
contribution markers; keep graphite titles and burgundy conference labels.
