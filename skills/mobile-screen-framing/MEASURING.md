# Measuring

Measure each screen as fractions of the full screen, and look at it through the guides. The numbers decide; the guides image confirms the numbers describe the right element.

## Safe-area insets

Draw the bars each size really has, and check the subject's and controls' top and bottom against them:

| Size | Top inset | Bottom inset |
|---|---|---|
| iPhone 375 × 667 (home button) | 20 pt status bar | none |
| iPhone 390 × 844 | 47 pt, notch | 34 pt home indicator |
| iPhone 393 × 852, 430 × 932 | 59 pt, Dynamic Island | 34 pt home indicator |
| iPhone 440 × 956 | 62 pt, Dynamic Island | 34 pt home indicator |
| Android 360 × 800, 412 × 915 | about 24 dp status bar, with a camera cutout | about 24 dp gesture bar, or 48 dp with three-button navigation |

The keyboard covers 35–40% of a phone's height (336 pt on a 6.1" iPhone, 260 pt on the 375 × 667). A tab bar is 49 pt plus the bottom inset on iOS, 80 dp on Android.

## An HTML mock

Build the mock from [templates/screen.html](templates/screen.html): it draws these insets per size, marks its system UI `data-system` and its tab bar `data-chrome`, sizes type in `rem`, follows dark mode, and moves the actions above the tab bar or keyboard when you show them. Set its tokens to the product's brand first. Mark anything tappable that is not a button, link, or input with `data-tap`. Keep the mock fluid (`%`, `vh`, `vw`, flex): a mock built at a fixed 390 × 844 passes on one phone and says nothing about the others.

Run `scripts/frame-check.mjs` from this skill's folder, once per screen. Give the subject as the first `--select`, then every element it must outweigh, the primary action, and any items whose gaps you want measured:

```sh
node <this skill's folder>/scripts/frame-check.mjs screen.html --select "#price" --select "#trial" --select "#primary" --out ./frames
```

Pass each `--select` as its own quoted argument. It emulates each phone size (default 375x667 and 440x956), and per size prints JSON and saves a screenshot and a guides image at 2× (thirds dashed yellow, middle lines dotted pink), named `<screen>[-android]-<scheme>-text<scale>-<W>x<H>`.

Per measured element, as a percentage of the screen: its box, bottom, and center; for text, the box of the text itself (`textCenterX`, `textCenterY`, `textAreaPx`, and `textTopPx` / `textBottomPx`), which is what counts, not the full-width block. Also `topPx` and `bottomPx` for the inset and fold checks; area and font size; `offscreen` and `visibleFraction`; `clipped` when a scroll region or an overflow-hidden parent cuts it off (fine inside a scroll region: measure the region instead); and `color`, `background`, and `contrast` (text against the layers under it, a scrim included). `background: image` means a gradient, an image, or an SVG sits behind it, and contrast for icons, borders, and focus rings is not measured: judge those on the screenshot. `overlaps` lists measured elements whose boxes cross; `contains` lists one inside another, which is right for a label in its card and a bug for two siblings. An element that is `hidden` or `not found` was not measured.

`audit` reviews the whole screen for step 4, skipping `data-system` UI:

| Field | Step 4 rule it checks |
|---|---|
| `subjectClearance` | Negative space: the nearest element to the subject and its distance in px. When `nearest` is something the frame calls related (SKILL.md, **Exceptions by frame**), it passes; measure the next one by hand. |
| `gaps` | Spacing: vertical gaps between the measured elements, top to bottom; `onScale` is true for a gap on the scale, false for an off-scale gap of 48 px or less, and `open space` for a larger off-scale gap, which is room left over by placing by fraction |
| `fontSizes` | Type: every font size on screen with its count |
| `leftEdges` | Margins: left edges of left-aligned text and controls in the screen's left half; expect the margin and at most one content inset |
| `accentColors` | Color: saturated hues outside the subject and the backdrop, as text or fill; expect one, plus red for errors. Gradients and pseudo-elements are not read: check them on the screenshot. |
| `smallTargets` | Touch targets: tappable elements under 44 px, or 48 px with `--platform android` |

The audit skips `data-system` UI, and skips the `data-chrome` tab bar for type, margins, and color.

Run it again for the other states:

- Dark appearance: `--scheme dark`.
- Large text: `--font-scale 3.1` (iOS AX5) or `--font-scale 2` (Android). Confirm an uncapped body text's `fontSizePx` grew by about the scale (17 → about 53 at 3.1); if it didn't, the type isn't in `rem`, the run proves nothing, and that size is **not checked**.
- Android: `--platform android`. It switches the template to Android insets and 48 dp targets, and measures at 360x800 and 412x915 unless `--sizes` says otherwise.
- Keyboard up: remove the template keyboard's `hidden` attribute.

Taking screenshots any other way: emulate the device viewport (DevTools device mode, Playwright `viewport`). Headless Chrome's `--window-size` lays out no narrower than about 500 px, so a 375 px shot comes out cropped and wrong.

## A Figma design

- **Frames:** one frame per phone size (the defaults in SKILL.md step 5), each with the status bar and home indicator or gesture bar drawn at the insets above.
- **Guides:** add layout grids to each frame: a Columns grid and a Rows grid, each with count 3, type Stretch, margin 0, gutter 0, for the thirds; a second pair with count 2 for the middle lines.
- **Positions:** read each element's X, Y, W, H relative to the frame from the design panel, or, with a Figma MCP connected, from its node metadata, and take its screenshot of the frame to look at. The center's fraction is `(Y + H / 2) / frame height`. A text layer's box includes its line height: for a subject on a guide, set its line height to 100%.
- **Step 4:** read the text styles and color styles the frame uses, the gaps from its auto layout, and its tappable layers' sizes.
- **Dark and large text:** with variable modes (Light / Dark; a type scale with a Default and an AX5 mode at about 3.1×), switch the frame's mode and measure again. Without modes, those states are **not checked**.

## A screenshot or an image

Measure on the image itself: find the subject's edges in pixels and divide by the image's width and height. For text and art with transparent padding, measure the visible pixels, not the layer's box. One image is one size, one appearance, one text size: record the others as **not checked**.

To draw the guides on any image:

```sh
ffmpeg -y -i shot.png -vf "drawgrid=w=iw/3:h=ih/3:t=3:c=yellow@0.9,drawgrid=w=iw/2:h=ih/2:t=2:c=magenta@0.8" guides.png
```

Yellow lines are the thirds, magenta the middle lines; both grids also draw along the image's top and left edges. Without ffmpeg, rely on the measured numbers and say the image check was skipped.
