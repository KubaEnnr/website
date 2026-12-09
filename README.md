# Build 20 updates

- Consistent primary contents font weight.
- Shared SVG download arrow geometry and rendered width.
- Supplied collapsed and expanded back-to-top artwork.
- Release-ready public copy across the site. Existing confirmed destinations are retained; payment addresses, store listing URLs and direct support destinations still need project-provided values.
- Asset cache revision 20.

# Build 19 updates

- Shared unnumbered table of contents with reference arrow controls.
- Desktop hover keeps all open rows expanded while the pointer is anywhere inside the contents; temporary rows close after three seconds outside and five-second row hover pins them.
- Consistent subpage and burger-menu title sizes, updated back-to-top icon, relocated Install contents above GitHub, corrected mobile Google Play arrow.
- Asset cache revision 19.

# SNGGLE website — Build 05

This standalone website follows the original Refined Design iteration 02 and the user's latest Donation Page (2) and Support Page (2) references. The rejected redesign is not used. No change was made to the original Figma or GitHub files.

## Preview

Open `index.html` directly, or in this directory run `python3 -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000. All images and code are local; no build tooling is required. No analytics, external font requests or network-dependent UI scripts are included.

## Build 05 changes

- Desktop and tablet (761px and wider): a native CSS zoom of 62% scales the entire site, including the header, footer, controls, typography and graphics. The original mobile scale is retained for readability and tap targets.
- Updated homepage composition follows the latest Home Page (2).webp reference: separated feature stickers, retro icons and phone artwork, with the wider introduction beneath the GET APP graphic. The approved text and illustration PNGs are unchanged.
- BACK is now aligned with the actual right edge of the content column, including desktop zoom. It expands leftward on hover or focus and near the bottom of the page.
- The supplied Opt.2.mp4 was inspected: H.264, 1114 x 492, 50 fps, 264 frames, 5.28 seconds. It contains two hover interactions: the outer outline traces clockwise in lime over roughly one second, and the decorative rays flash. The inner brackets, label and download arrow remain stationary. The highlight stays until the pointer leaves. A lightweight SVG/CSS reconstruction applies the same effect to GET APP and Google Play, without the recorded cursor, embedded video, image swaps or resizing. Keyboard focus and reduced motion are supported. The border and ray geometry are manually aligned to the supplied button graphics rather than a pixel-exact replay of the recording.

## Inherited Build 04 changes

- Original face graphic in the desktop header and GitHub cards; mobile text logo remains as in reference.
- Homepage phone, feature stickers, retro icons and download button from the provided Section 1 artwork, with independently responsive phone/icon layout on mobile. Original illustration canvases are unmodified. Crops of the supplied component artwork are separate assets; the original Section 1 image is retained.
- Original installation scene from Section 2; mobile window is adapted using crops of the supplied graphics, a stacked store list and the perspective grid. The desktop scene uses accessible control overlays and is not a flattened page screenshot.
- Download button artwork was sourced from the supplied graphics. Build 05 replaces the earlier pulse/glow animation with the MP4-matched border trace described above.
- Donation: full-width dark TOC with lime border, numbered anchors, mascot GitHub banner and responsive payment placeholders. The latest design replaces the earlier lime sidebar.
- Support: full-width numbered TOC, three category sections and seven main accordion panels, updated secondary navigation, two-part issue tracker and contact card. All 34 prior documentation sections are retained inside the new panels, including original anchor IDs. No unsubstantiated memory hygiene/anti-dumping details were added. The precise repository count was not supplied, so the badge uses a neutral label.
- Existing FAQ, BACK-to-top control, and mobile menu are preserved. The same logo update is applied across the five pages.

## Unverified items

The user-supplied copy is retained; technical/security claims and conflicting password manager availability descriptions still require project review before publishing. Official app store destinations, donation addresses and contact channel destinations have not been supplied. Payment QR graphics are intentionally non-scannable, address-copy controls are disabled, and unverified store/contact controls do not navigate. The GET APP link opens the Install page. The face graphic is low-resolution (66 x 51), so large GitHub banners may look soft. Original IBM Plex Sans Condensed, Geo and Iceland font binaries were not supplied; local font-family fallbacks remain. No full-page design screenshots are used as page backgrounds.

## QA

Chromium in-memory rendering with the project's CSS, JS and image data at 320, 390, 768 and 1440 px: all five pages passed horizontal overflow and image-loading checks. Both download hover animations, Support accordion opening, Donation BACK bottom state, and static local paths/anchors were checked. Browser restrictions prevented direct file/HTTP navigation in this environment, so the preview used equivalent in-memory HTML and assets. Production CSP/network behavior, actual store/contact/payment destinations and exact original font rendering require local verification.

## Build 05 QA

In-memory Chromium preview checked all five pages at 320, 390, 768, 1440 and 1920 px for horizontal overflow and broken image loads; all passed. Measured BACK right edge coincided with the content column at desktop widths, and mobile alignment was checked after correcting the homepage margin. At 1440 px, both button hover traces reached their completed state, reset on mouse exit, and BACK entered its expanded bottom state. Native file/HTTP navigation remains blocked by the test environment; preview substitutes equivalent in-memory assets, so deployment-level testing remains necessary. The current font fallbacks and unavailable official store/payment/contact links remain unchanged.


Build 06 updates:
- Expanded install-page floor/grid artwork to full viewport width.
- Back button fixed to the bottom position and shifted one button-width to the right of the content column on desktop.
- Added reconstructed arrow-jump hover animation on GET APP and Google Play buttons.

## Build 07

- Retains Build 06 pages, copy, desktop 62% scale and fixed-bottom BACK control. The desktop BACK offset now uses the collapsed button width rather than the expanding label width.
- Install floor uses the original transparent 1440 x 289 artwork as an independent full-viewport layer. The baked-in floor was removed from the desktop scene so the grid is not doubled.
- GET APP and Google Play retain stationary arrows, button text and artwork. The six white accent strokes are separated into individual anti-aliased raster layers and bounce outward in staggered 520 ms loops during hover or keyboard focus. The existing lime border trace is retained. Reduced-motion mode disables the jump. No video, external libraries or network calls are required for these effects.
- Browser preview at 320, 390, 768, 1440 and 1920 px showed no horizontal overflow or missing eager images on any of the five pages. Both hover effects and their reset were checked at 390 and 1440 px. The desktop grid was measured at the full viewport width. Native HTTP navigation was blocked by the test environment, so rendering used an in-memory Chromium preview with embedded copies of the same local assets and scripts (CSP omitted for preview only). Live deployment is not tested.
- Original fonts and official app-store, donation and support destinations remain outstanding. No changes were made to Figma or GitHub.


Build 08 incremental draft: full uncropped Google Play vector rays, collapsed BACK with hover/bottom expansion, smooth vector GitHub eye artwork based on the provided banner, separate title accent strokes, FAQ contents with question-level links and adjusted Donation title spacing.


## Build 09
- Integrated the supplied mobile hero and installation artwork, with independently animated complete Google Play strokes and separately positioned store controls.
- Mobile mascot logo and sticky top navigation on every page; anchor offset and footer spacing updated.
- Previous Build 08 corrections retained; desktop 62% scale unchanged. Store and payment links remain unconfigured.


## Build 10
- Includes pending mobile table-of-contents and installation-panel corrections.
- Mobile BACK control: 31 x 30 CSS px collapsed, flush with right viewport edge, outlined arrow, original 76 px bottom offset. Hover (where supported), keyboard focus and bottom expansion retained. Desktop unchanged.
- FAST packaging only; no new browser regression test or preview.

Build 11: copy corrections across pages; original high-density mobile hero; extracted high-density install panel; larger CSS store arrows. Copy changes are language edits, not technical verification. Incomplete FAQ fragment removed without inventing an answer.


Build 12: Mobile install artwork already includes the final three store buttons and large green arrows. Removed the duplicate visible HTML layer, preserving transparent disabled hit areas at the matching positions. Cache-busted the updated stylesheet on Install. No other page changes.


Build 13: Install table of contents retains its native collapsed-by-default details/summary interaction and receives the shared lime border, including its open-state divider. Install stylesheet URL version incremented. Other pages unchanged.


Build 14: slightly smaller/lighter homepage body copy; larger, medium-bold desktop TOC entries; neutral desktop navigation and TOC highlights; magenta mobile menu arrows/current-page text; FAQ and Support visible titles, subtitles and accents. Prior layouts, store assets, BACK control and Install collapsible TOC preserved.

## Build 15
- Applies approved design changes: fixed mobile header with reserved flow space (iPhone hardware verification pending), shared spacing, 20px standard mobile margins / 16px at <=360px, expandable TOC rows, five mobile hero stickers, SVG eyes and local WebP assets. Install panel retains its footprint.
- Homepage feature and introduction copy preserved on request. Install copy minimally corrected; Support, Donation and FAQ reviewed. Password manager treated as available at launch; specific integrations remain release-dependent. Memory Hygiene section added from reviewed draft.
- Official store and donation destinations remain disabled until supplied. No claim of independent security audit or GrapheneOS endorsement is established by this content review. Homepage marketing claims intentionally retained pending separate approval.
- Deploy the contents of this folder to a separate build-15 branch for review. No repository write was performed.

Validation: local paths and fragment IDs checked; Chromium in-memory previews at 320, 390 and 1440 CSS pixels showed no horizontal overflow or broken image loads. Mobile header stayed at viewport top after scroll; subsection disclosures opened. Native iPhone Safari and live GitHub deployment not verified. Critical dark background is inline with a CSP hash. Unused legacy asset files removed.


## Build 16

- GET APP: six inline SVG polygons reconstructed from the original stroke masks; no PNG stroke requests. Existing jump timing and border animation retained.
- Contents: parent rows are buttons; terminal rows are links. Desktop fine-pointer hover opens after 200 ms, closes 3 seconds after leaving, pins after 5 seconds of continuous hover. Clicking a transient expansion pins it; clicking a pinned row closes it. Mobile and keyboard use explicit toggles. Install outer contents remains collapsible.
- Mobile menu: direct navigation uses the wide reference arrow; Support and FAQ use a separate larger downward chevron button with accessible expanded state. Page title remains a direct link.
- No content or unrelated layout changes.


## Build 17
Reference-aligned mobile navigation arrows, GitHub banner arrow, Google Play vector accents and Support Channels panel. Existing WebP artwork and content preserved.

Build 18: mobile hero proportions and placement updated from latest reference; Install contents shared styling and plus/minus; numbered FAQ categories; original Support Channels SVG geometry restored. Existing content and optimized assets retained.
