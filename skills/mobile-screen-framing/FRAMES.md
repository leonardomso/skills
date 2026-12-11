# Frames

One section per frame: its subject, where the subject goes, the guide that step 5 checks, and screens that use it. Guides, **on a guide**, **rest**, **weight**, **caption**, and each frame's exceptions to the checks are in [SKILL.md](SKILL.md).

## Rule of thirds

**Subject:** a number or a word that is the point of the screen: streak count, timer, balance, price, step count, year.

**Placement:** set it huge: at least 3× the body font size at the default text size, and still inside the side margins on the smallest phone. Its center sits on the top third. It is centered on the middle line, or aligned to the leading margin when the screen's title is. Its controls (keypad, calendar, history list) fill the bottom two thirds, with the primary action in the thumb zone.

**Guide:** the center of the text itself (the script's `textCenterY`), not of a full-width block, is on the top third. Set the subject's line height to 1 so that center matches the glyphs.

On a paywall, the subject is the billed price when one plan leads, or the row of plan cards when the user must choose; then the cards' center is on the top third and each card's price outweighs its other text.

**Seen in:** Duolingo's streak count over its calendar, MoonPay's amount over its keypad, Focus Friend's timer.

## Central column

**Subject:** one hero object: a mascot, an illustration, a globe, a cover, a logo, a mood shape.

**Placement:** centered on the middle line, its center between 40% and 60% of the height. It may be wider than the central column. At the subject's height the column holds only the subject; the rest is quiet and pushed to the edges: a title or status at the top, one action in the thumb zone.

**Guide:** the subject's center is on the vertical middle line, and between 40% and 60% of the height (a hard range; the 2% tolerance applies to the middle line only).

**Seen in:** Bump's globe, How We Feel's mood shape, a brand-color splash with a centered mark.

## Horizon

**Subject:** media that carries content (a photo, a map, cover art, an illustration of the place); the details below are its caption.

**Placement:** a hard horizontal edge splits the screen: media above, bleeding under the status bar; title, facts, and actions below, often on a sheet with rounded top corners. The edge sits on the top third when the details are what the user came for (a listing, a place, a profile), and on the middle line when the media is (a photo, a map to pan, cover art). Controls drawn on the media (back, share, favorite) sit in the safe area on a scrim or a filled button, so they stay legible on any image. When the sheet drags between heights, frame its resting height.

**Guide:** the edge, not the media's center, is on the top third or the horizontal middle line.

**Seen in:** Airbnb's listing photo over its details, Bump's map over a place sheet.

## Over the shoulder

**Subject:** the reason line on a **primer**: the app's own screen, shown before the system permission dialog and still behind it when the dialog appears. The dialog is the app's to frame, not to draw; the app owns when it fires, the primer around it, and, for permissions that have one (photos, location, contacts, camera, tracking; notifications have none), the explanation line iOS prints inside the dialog: write it in the same voice as the primer.

**Placement:**

- Show the primer right before the system dialog: when the feature first needs the permission, or in onboarding when the app explains up front why it will ask. It says, in the app's voice, what the user gets by allowing it.
- The reason (a headline, with at most one short sentence under it) sits between the safe area's top and the band's clear edge, placed from the safe area's top. A carried element from **In motion**, or a small brand mark, may sit above it. iOS centers its alert and dims the screen behind it, so the reason needs contrast that survives the dim.
- The **band** is the dialog's rectangle plus 4% of the height above and below it; it holds only background (art, color). iOS centers its dialog, and its height depends on the kind: a side-by-side two-button dialog (notifications, camera, contacts) is short, a stacked one (location, with its map, and tracking) is tall, and on the smallest phone the stacked one leaves little room above it. Measure the band from the template's matching alert (`#system-alert` or `#system-alert-stacked`), drawn over the primer. Android draws its dialog in different places across versions and makers; take its band from a device screenshot, or mark it **not checked**.
- The primer's actions sit in the thumb zone, below the band: Continue (or the feature's name), which fires the system dialog, and a quieter Not now, which leaves the system prompt unspent for later.
- A pointer (an arrow, a mascot looking at the dialog) may point at the dialog. It states what Allow gives the user, honestly; App Review rejects primers that pressure or trick people into consent.
- After a denial, design the primer's second state: on iOS the system won't ask again, so its button reads "Open Settings". On Android, show the reason and ask again; after a permanent denial, the button opens the app's settings too.

**Guide:** the reason's bottom is above the band's top; nothing but background sits in the band; the primer's actions are in the thumb zone and below the band. The dialog itself takes no guide.

**Seen in:** Duolingo's owl asking to remind you above the prompt, Hinge's "Don't miss when someone wants to connect" above it.

## Masthead

**Subject:** the screen's title over the start of its list: settings, inbox, library, a list of accounts or habits. The user came to scan, so the shot is the top of the list.

**Placement:** a large title (about 34 pt, bold) on the side margin, directly under the status bar or the navigation bar. The list starts right under it, so content shows from the first glance: rows of one height, grouped by meaning with a group gap (24 or 32), each row's text on one content inset. The screen's one primary action (add, compose) is a toolbar item at the top right on iOS, or a floating button in the thumb zone at the bottom right on Android.

**Guide:** the top of the title's text (the script's `textTopPx`) sits within 16 pt below the safe area's top (or the navigation bar's bottom); the first row's top is above 25% of the height; the title's font size is at least 1.5× the rows' text.

**Seen in:** iOS Settings, Mail, and Notes.

## Rhythm

**Subject:** the repeated item the user scrolls through: a feed post, a card, a tile, a result. The items are equal on purpose; the shot is their beat.

**Placement:** every item shares one structure, one width, and one gap; in a grid, one column count and one gutter. At rest the fold cuts an item: the **fold** is the tab bar's top, or the bottom inset's top when there is no tab bar, and the last visible item crosses it with 20% to 80% of its height showing, so the screen says there is more. The header (title and any filter row) stays short, ending above 20% of the height. The primary action, if any (compose, post), is a quiet icon button in the header, or a floating button above the tab bar at the trailing edge; the feed itself is the thing to act on.

**Guide:** the gaps between measured items are equal (the script's `gaps` all match); the last visible item shows `(fold − its top) / its height` between 20% and 80%; the header ends above 20%.

**Seen in:** Retro's weekly photo feed, Timeleft's event cards, any shop grid.

## Focus

**Subject:** the field in use: the email field on a login, the search field, a chat composer, the current field of a form. The shot is framed with the keyboard up.

**Placement:** the focused field sits in the upper half of the space between the safe area's top and the keyboard's top. Exactly one field shows focus (a stronger border, the accent color, or a caret). The next field the user needs is visible too, not under the keyboard. The primary action (Continue, Send, Search) sits directly above the keyboard or as the last visible element above it. In a chat, the composer sits directly on the keyboard and the latest message directly above the composer.

**Guide:** the focused field's center is above `(safe-area top + keyboard top) / 2` (for a chat: the composer's bottom touches the keyboard's top); the primary action is visible above the keyboard; one field shows focus.

**Seen in:** one-field-per-step sign-ups with Continue riding the keyboard, every chat app's composer.

## In motion

**Subject:** one element that carries through a sequence: a logo, a coin, an object, a character.

**Placement:** compose the screens as one shot. The carried element appears on every screen and does one of two things between neighbours:

- **Holds** when the neighbours share a frame, as in a paged onboarding where each screen centers the mascot: same center, same size, so a swipe reads as one stage. What changes is around it: the copy, the background color, the element's pose or expression.
- **Moves decisively** when the next screen has a different frame or subject: it shrinks to a mark above a primer's reason or a paywall's price, or travels into the next screen's layout. Its center moves at least 25% of the screen's height, or its size changes at least 2×.

Anything between those, a nudge of a few percent, reads as misalignment, not motion. Each screen still passes its own frame. With iOS Reduce Motion or Android Remove animations on, a moving element cross-fades between positions instead of travelling. Onboarding, splash to home, and reveals take this frame; transactional flows (checkout, sign-up forms) are framed screen by screen.

**Guide:** each screen passes its own frame, and the carried element is on every screen. Between neighbours sharing a frame, its center and width match within 2%; between neighbours with different frames, it moves or resizes by at least the amounts above, and on a screen framed for another subject it weighs less than that subject. The report lists its position and size per screen.

**Seen in:** Phantom, Pool, and Dispo onboarding, where a mark or a coin moves through screens as the background changes.
