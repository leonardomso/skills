---
name: mobile-screen-framing
description: Mobile screen framing — design phone app screens the way a photographer frames a shot, as HTML mocks or Figma frames. Use when designing a mobile app's screens or flows, or critiquing a mobile screen design or screenshot.
---

# Mobile screen framing

Design each phone screen the way a photographer frames a shot: one **subject**, placed by one **frame**, measured against **guides**, with the rest of the **shot** composed around it. Source: Adi's ["compositions of high taste apps"](https://x.com/0xaditin/status/2128522934180512219) (appllama.io), which draws photography guides over screens from Duolingo, Airbnb, MoonPay and others.

The design lives as an HTML mock built in Claude Code, or as frames in Figma; building it in native code is a separate job, after this one. The scope is portrait phone screens; for tablet, landscape, or a foldable's inner screen, say so in the report and design by platform convention.

- **Design**: run steps 1–6. An HTML mock starts from [templates/screen.html](templates/screen.html).
- **Critique** an HTML mock, a Figma frame, or a screenshot: run steps 1, 2, 5 and 6. Deliver the report first; then change only what the user picks, rebuilding the screen from the template when the fixes are structural.
- **Flow** (onboarding, sign-up, splash to home): run the steps per screen, then frame the sequence with **In motion**.

[examples/README.md](examples/README.md) lists images of these rules applied, by frame. Open the one for the frame you picked.

## Guides

Guides are fractions of the **full screen**, edge to edge, bars included, so they hold on every phone and in px, pt, or dp alike. On a 390 × 844 pt iPhone the thirds fall at x 130 / 260 and y 281 / 563.

| Guide | Where |
|---|---|
| Thirds | vertical lines at 1/3 and 2/3 of the width; horizontal lines at 1/3 and 2/3 of the height |
| Middle | the vertical line at 1/2 of the width, and the horizontal line at 1/2 of the height |
| Central column | the band between the vertical thirds |
| Thumb zone | from 2/3 of the height down to the top of the tab bar, home indicator, or gesture bar (the screen's bottom on phones with a home button). With the keyboard up, the strip directly above the keyboard. |
| Safe area | clear of the status bar, Dynamic Island or camera cutout, home indicator or gesture bar, and rounded corners. The subject and every control sit inside it at rest; backgrounds and media bleed under it, and scrolling content passes under translucent bars. |

**On a guide** means within 2% of the screen's height for a horizontal guide, or width for a vertical one: about 17 pt on an 844 pt screen.

**Rest** is the state the screen is framed in: where the user spends their time on it. Usually scrolled to the top; for a chat, scrolled to the latest message; when the main interaction opens the keyboard (login, search, chat, a form), with the keyboard up.

**Weight** decides prominence:

- Text against text: by font size. A button weighs as its label, so a full-width button never outweighs a giant number.
- Anything else (an image, an illustration, a card, a chart), against anything: by area, taking text's area as the box of the text itself, not its full-width block.
- Groups are ground, not competitors: a keypad, a list, a sheet, a message list, a tab bar, a background.
- A subject set in two sizes (a balance with smaller cents) weighs as its larger size and counts as one size.
- In a mock, a gradient standing in for a photo is media, not background.

A **caption** is the subject's own label, unit, or delta line ("Total balance", "day streak", "+$126.40 today"). It sits from 8 pt up to half the subject's height away, on the spacing scale, and the subject still outweighs it.

## Exceptions by frame

The checks in steps 1, 4, and 5 apply to every frame except where this table says otherwise. It is the one place exceptions live; FRAMES.md describes placement only.

| Frame | Weight test | Negative space | Other |
|---|---|---|---|
| **Rule of thirds** | applies | its caption is related | |
| **Central column** | applies | 32 pt instead of 24; its caption is related | |
| **Horizon** | applies | the sheet against the media and the controls drawn on the media are related | the media bleeds under the status bar |
| **Over the shoulder** | the reason against the other copy outside the dialog; the actions' labels are exempt | the dialog's band holds only background | the reason and the actions sit outside the band (FRAMES.md); at the largest text size the band check is **computed, not seen** |
| **Masthead** | the title against the rows | exempt | the primary action is a toolbar item or a floating button |
| **Rhythm** | skipped: the items are equal on purpose | exempt | the fold item runs off the bottom; the primary action is a header icon or a floating button |
| **Focus** | replaced by the single-focus check | the next field, and a chat's latest message, are related | the primary action rides the keyboard |
| **In motion** | per screen, by that screen's frame | per screen | the carried element weighs less than the subject on a screen framed for another subject |

## Frames

Each frame's placement, its guide, and screens that use it are in [FRAMES.md](FRAMES.md). Read the section for the frame you pick.

| Frame | Its subject |
|---|---|
| **Rule of thirds** | A number or a word that is the point: streak, timer, balance, price, step count |
| **Central column** | One hero object: mascot, illustration, cover, logo, mood shape |
| **Horizon** | Media that carries content (a photo, a map, cover art) with details below it |
| **Over the shoulder** | The reason on a permission primer, framed around the system dialog |
| **Masthead** | A list the user scans: settings, inbox, library. The subject is the title over the start of the list. |
| **Rhythm** | A repeated item the user scrolls: a feed post, a card, a tile |
| **Focus** | The field in use: login, sign-up, search, a form, a chat composer |
| **In motion** | One element carried across a sequence of screens |

## Parallels

Many screen types are already solved, and the solution repeats across apps. Start from the shared layout; make the art, color, and words your own.

| Screen type | Frame | The shared layout |
|---|---|---|
| Branded moment after launch | Central column | Full-bleed brand color, the mark centered. The system launch screen is not designed as a shot: on iOS it is a static near-copy of the first screen, on Android 12+ the system draws the icon. |
| Amount entry, timer, balance, streak, stat | Rule of thirds | Giant figure on the top third, keypad or detail below |
| Progress ring, breathing, check-in | Central column | The subject centered inside the ring |
| Celebration, empty state, onboarding with a mascot | Central column | The art centered, one line of copy below it, one action in the thumb zone |
| Listing, place, product, profile detail with a photo or map | Horizon | Media above, a sheet of details below |
| Paywall | Rule of thirds | The subject is the billed price or the plan choice, and a trial or discount weighs less than the billed amount. Restore, terms, and a close control stay visible. |
| Permission request | Over the shoulder | Brand art behind, the reason above the dialog |
| Settings, inbox, library, any list of rows | Masthead | Large title on the margin, grouped rows straight under it |
| Feed, gallery, results, shop grid | Rhythm | Identical items at one gap, the fold cutting the last one |
| Login, sign-up, search, chat, checkout form | Focus | The active field high above the keyboard, the action right on top of it |

## 1. Name the subject

Name the one element the screen exists to show. Two single elements **compete** when their weights are within 1.5× of each other: pick one, then shrink, mute, move, or cut the other. In a critique, the competition is the first finding.

Media that carries no content (a gradient, a pattern, a texture) is background, never the subject.

Done when each screen has exactly one subject that passes its frame's weight test (see **Exceptions by frame**).

## 2. Pick the frame

Look the screen type up in **Parallels**; otherwise pick by what the subject is, from the Frames table. When the user's brief stresses something the screen type doesn't ("a big photo" on a place detail), the brief decides the placement. When no frame fits, say so, name the nearest frame and why it falls short, and compose the screen by platform convention plus step 4.

Done when each screen has one frame and a reason that names its subject type.

## 3. Place it

Lay the screen out so the subject lands where its frame says, at rest. Place by fraction of the full screen, so the placement holds on every phone:

- **HTML mock**: inside the template's full-screen `.screen`, give the subject the class `place` (centered) or `place-start` (on the margin) and `style="top: <f × 100>%"`; the class centers it on that fraction. A frame that names an edge or a range instead (Masthead's title, Over the shoulder's reason) is placed from the safe area's top: `top: calc(var(--top) + …)`. Size type in `rem`, and cap a large subject (`min(4rem, 19vw)`) so it fits the smallest phone.
- **Figma**: one frame per phone size. In each, set the subject's Y to `f × frame height − its height / 2`.

When the screen has a primary action, it sits in the thumb zone, unless the frame says otherwise. Platform-placed buttons (Done in a sheet header, back) keep their platform position. A tab bar is platform chrome: 49 pt plus the bottom inset on iOS, 80 dp on Android; actions sit above it.

Done when every placement is a fraction of the screen or an offset from the safe area, and the primary action sits where its frame says.

## 4. Compose the rest of the shot

The subject is placed; now make everything else serve it. A photographer keeps space around the subject, lets lines lead to it, and keeps the rest of the frame quiet:

- **Negative space**: nothing unrelated comes closer than 24 pt to the subject. What counts as related is in **Exceptions by frame**.
- **Leading lines**: anything with a direction (a character's gaze, an arrow, a pointing hand, a chart's trend, a road in a photo) points at the subject or the primary action, or into the screen.
- **Margins**: one side margin per screen: 16 or 20 pt on iOS, 16 dp on Android, 24 for an airy onboarding screen. Left-aligned text and controls start at the margin, or at one content inset (a row's text after its icon). Full-bleed media and centered elements are exempt.
- **Spacing**: every gap comes from 4, 8, 12, 16, 24, 32, 48, 64. Things in one group sit close (4–16) and groups sit apart (24 or more), so proximity shows what belongs together. Open space left over by placing by fraction is not a gap.
- **Type**: at most four font sizes on a screen, no two within 10% of each other, and at most two weights. Tab bar labels and system UI don't count.
- **Color**: one accent hue, spent on the primary action and active states. Everything else is neutral or the brand background; the subject's own art, and red for destructive or error states, are exempt. Accent text and icons on the background need 3:1 or more; use a darker shade of the accent for them when the fill shade can't reach it.
- **One primary action**: at most one filled button per screen; other actions are quieter (outline, text, or icon). A back or close button drawn as a small filled circle on media is chrome, not a second primary.
- **Touch targets**: everything tappable is at least 44 × 44 pt on iOS and 48 × 48 dp on Android.

Done when every rule above holds on the screen, or a broken one is named in the report with its reason.

## 5. Check it

Measure each screen at rest on the smallest and the largest phone you design for, following [MEASURING.md](MEASURING.md). By default: 375 × 667 and 440 × 956 for iOS, 360 × 800 and 412 × 915 for Android.

A screen passes on a size when, with the exceptions its frame has in **Exceptions by frame**:

- the subject is on the guide its frame names in FRAMES.md,
- the subject passes its frame's weight test,
- in light and dark appearance, the subject holds its position, and its contrast against its background is at least 4.5:1 (3:1 for text 24 px or larger, and for non-text art),
- the subject and controls are inside the safe area (their top and bottom in px clear that size's insets, listed in MEASURING.md), and above the keyboard when it is up,
- the primary action, if there is one, sits where its frame says: by default in the thumb zone, its top edge at or below 2/3 of the height, its bottom above the bar,
- no measured element runs off the screen, no two overlap, and no element sits inside another it doesn't belong to; an element clipped inside its own scroll region is fine,
- every step 4 rule holds.

Then check the largest text size: iOS AX5 (body text at about 310%) and Android's 200%.

- **Holds**: the subject's center stays within 5% of its guide (Over the shoulder: per its row in **Exceptions by frame**), and the safe-area, off-screen, overlap, and primary-action checks still pass.
- **Scales**: body text scales fully; titles, the subject, button labels, and tab bar labels scale less, so cap them. Supporting text wraps, or scrolls in its own region above the actions.
- **Not applied**: the weight test and the type count. Capped titles meet full-size body text there by design.

Mark a size you computed instead of rendering **computed, not seen**, and a size you could not check at all **not checked**.

Done when every screen passes on every size checked. In a design, a weight failure sends you back to step 1, a position failure to step 3, a step 4 failure to step 4; in a critique, each failure becomes a report row.

## 6. Report

For a design, one line per screen beside the work: subject, frame and its reason, where the subject lands as a percentage, any step 4 rule broken on purpose, and the guides images.

For a critique, one row per screen, then the guides images:

| Screen | Subject | Frame | Where it sits now | Fix |
|---|---|---|---|---|
| Wallet home | Balance | Rule of thirds | Center at 45% of height; Send and Receive both filled, at 52–55%, above the thumb zone; three weights | Move the balance's center to 33%; keep Send filled, make Receive an outline, move both into the thumb zone; drop to two weights |

Done when every screen has a row, every miss has a fix stated as a target percentage, a size, or a layout change, and a passing screen's fix reads "none".
