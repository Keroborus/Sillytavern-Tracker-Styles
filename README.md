# Tracker Styles (SillyTavern extension)

A companion to **Tracker Enhanced** (`SillyTavern-Tracker`). It restyles the tracker drawn
above each message when the tracker's message template uses the `trk-*` classes. This was
Asgard Rail's Tracker tab (up to 2.8); it now works with any theme. When Asgard Rail is on,
the colours you leave empty follow its look.



## 1.22: the Scene column
**Layout → Dock design: Scene column.** The tracker with no pictures, beside the chat (the avatars stay in the chat). The Portrait column is still there as its own choice.
- **Four tiles on top:** the date (a large faded day number), the time (the dial or the day ribbon, *Time*; tinted for dawn, morning, afternoon, dusk or night), the place (a faded compass) and the weather (a faded drawing and a colour for its type: clear, clear night, cloudy, rain, snow or sleet, storm, mist, wind; *Inside* when the location is indoors). Click a tile to correct it, with a lock for place and weather.
- **Here:** one row per person: name, change dot, a heart when hurt or a droplet for tiredness and the like, and their posture. The main cast's thoughts show under them (following the *Thoughts* setting). Click a name to open their fields, each with its lock, plus Thoughts, Portrait and Chronicle. One person open at a time. NPCs share one "Also here" line; click one to open them.
- **Off-screen** folds to a count (click for the list). **Coming up** shows Chronicle's soonest thread.
- *Column width* in pixels (360–640, shared with the Portrait column), or drag the inner edge.
- **Tile colours (1.22.3):** the tiles have their own colours: violet for the date and place, the light of the hour for the time, and the weather's colour for the weather. *Tile colours: Your theme* puts every tile in your accent instead. Surfaces and text come from your theme either way. The heart and droplet are the same as in the other docks. The whole row, thought included, highlights and opens as one.
- **Text colours (1.22.2):** the thoughts use your theme's quote colour and the dots by the names your theme's accent. Each can be set under the Scene column's settings: *Thoughts colour*, *Dots by the names* (one colour, each person's own, or none) and *Dot colour*, *Hurt colour* (the heart) and *Tired colour* (the droplet). The dots for what changed follow *Change colour*.
- **A dot colour for each person (1.22.4):** open someone and use *Dot colour* to pick the dot by their name; it's kept by name for every chat (*Reset dot* removes it). A colour you pick shows whatever *Dots by the names* says, and with *None* only the picked ones show.
- **1.22.5:** a bigger clock and weekday; the weather tile always says *Inside* or *Outside* (the same test as the weather layer: a place counts as inside only when its name has an indoor word like hall, room or chambers).
- **Weather icons (1.23):** the weather tile uses [Meteocons](https://meteocons.com) by Bas Milius (MIT; `meteocons/` holds the icons and their LICENSE): animated, in four styles (*Weather icons*: Fill, Flat, Line, or one colour that follows the tile), or the simple faded drawing. They stand still when *Weather → Motion* is *Always still*, or *Follow the system* and the system asks for less motion.
- **Health (1.22):** plain exhaustion and soreness ("Exhausted", "Mild soreness in the right arm") now count as minor in every dock; "barely standing", "collapsing", "severe" or "extreme" still count as hurt.

## 1.20: the Story column
**Layout → Dock design: Portrait column (1.21).** The tracker alone in a column beside the chat (Chronicle has its own column now: its *Column* mode docks on the other side).
- On top: the tracker history (arrows and a dot for each of the last few trackers), the hour as a small dial or a day ribbon (*Time*), the place as the title with the wider area above it, and the date, time passed and weather. Click the time, place or weather to correct it.
- One person large: the portrait edge to edge, with their posture (and its lock), and their thoughts behind *Thoughts*. The picture button picks a portrait. The main cast sit as round faces on the picture's lower edge (change dot, hurt mark, and "last" on whoever spoke last).
- The big portrait follows whoever spoke last: your persona after your message, the other main character after a reply. Click a face to keep someone in view; *A face you click* sets whether that stays until you choose "follow" again, or gives way at the next message.
- Under the picture: their fields with locks, then the first four things Chronicle holds about them (relationships, promises) and a button for the rest.
- A rail down the chat-side edge: supporting characters in the scene, then the ones away (dimmed, with their last known place), then NPCs when the tracker has some. Click any of them to show them large.
- *Column width* in pixels (360–640, default 440), or drag the inner edge.

**Layout → Dock design: Story column.** A wide column beside the chat (36% of the window by default, 25–55%) that pushes the chat aside instead of lying over it. It replaces the dock; the "changes this turn" strips under the messages stay.
- **Top row:** tracker history (#45 ‹ ›), **Edit tracker** (Tracker Enhanced's editor, with regenerate), Chronicle's workspace, move to the other side, fold to the rail.
- **Time, Location, Weather** as tiles. Click one to correct it: the value is saved to the latest message's tracker through Tracker Enhanced (and a locked value follows). Location and weather can be locked from the same editor.
- **The cast,** from the tracker: main cast, supporting cast, and NPCs ("also here"), plus "N off-screen" (Whereabouts). Four layouts, in the column's **Set cast** panel or the settings: **Portraits** (large for the main cast, smaller for supporting), **Roster** (a row each with what they're doing; four, then "+N more"), **Filmstrip** (small portrait cards, scrolling sideways), **Side rail** (portraits down the column's chat-side edge).
- **A person's details** (fields with locks, thoughts, portrait picker, Chronicle's relationships and promises) open **below** the cast or as a **pop-up** over the column.
- **Set cast** edits the Author's Note's *Main characters*, *Supporting characters* and *Also track* lines (the chat's note, else the character's): drag names to reorder or move them between groups, add or remove names, pick portraits. Saved back to the note in the same `{{// Label: …}}` form.
- **Chronicle** (1.4+) draws its part under the cast: Coming up, In play (pinned and recalled memories, with Edit and Pin), Just recorded (with Undo), the Timeline, and a quick-add bar at the foot. Without Chronicle the column is the tracker alone.
- **Portrait size** (1.20.1): Small (the original size), Medium (140%), Large (180%) or Extra large (225%), for every cast layout and the pop-up picture. In the Set cast panel and the settings.
- **Portraits and Filmstrip wrap** onto more rows instead of scrolling (1.20.3). Past ten people, the rest wait behind a **+N** button that opens everyone (and **–** folds them again).
- **Portraits layout (1.20.4):** the main cast on its own row, bigger and up to three across (a third of the column at most); the supporting cast on the rows under it.
- Drag the column's inner edge to resize it. Below 1000px wide it falls back to the banner, like the other docks.

## 1.11.3: Living World in the Scene tab
- With Living World installed (and its "Show events in Tracker Styles' Scene tab" setting on), the Cast dock's **Scene** tab has an **Off-screen** section after "Who's here": the same event cards as Living World's workspace, with their buttons (pull into story, next stage, reroll, drop, save to book, edit in place, approve). Living World draws the section; the dock redraws when its events change (`window.TrackerStyles.refresh()`, and Living World's signature is part of the dock's).

## 1.8: locks, health and thoughts
- **Locks:** in the dock (tiles design), every character value, a Health line, the location, the weather and other scene lines have a lock button. A locked value is kept: Tracker Enhanced (with the local *fieldRules* patch) tells its model the value is fixed and writes it back after each generation. Locks are saved per chat (`chat_metadata.trackerLocks`, `{path, value}`), listed under "N locked fields" with unlock buttons. Time can't be locked. Without the patch, the buttons only mark the field.
- **Thoughts** (a field named like Thoughts) never show in the banner's details or the "changes this turn" strips under messages; in the dock they stay behind "Show …'s thoughts".
- **Cast order (1.8.1):** the dock and the details list the main cast in the order of the Author's Note's `Main characters:` line, the persona first unless the line places it (or Tracker Enhanced's `mainCastPersona` is `last`). Old trackers line up with new ones.
- **Cast dock (1.9, Layout → Dock design: Cast, the new default):** the place is the panel's title, with the wider area above it and the date, time and weather under it. Three tabs:
  - **Cast:** the main cast as portrait tiles (your character and persona pictures; a dot when they changed, "Hurt" when they have a Health entry). Click one to open its details under the tiles: health, a Thoughts button, then each field as a label over its value, with its lock. NPCs are pills under "Also here"; click one for its details.
  - **Changes:** what changed in the latest message.
  - **Scene:** date and clock, the full location and weather (with locks), anything else at the top level, who's here, the locked fields, and the Show as / side buttons.
  **History (1.9.1):** the top line shows which message's tracker this is (#13). The arrows step to the tracker before or after, and **Latest** jumps back. A new tracker, or folding the dock, returns to the latest. Looking back hides the lock buttons, since locks apply to the latest tracker.
  **Over the chat (1.9.2, Layout → Open over the chat, on by default):** the open dock lies over the messages instead of narrowing the chat. The chat keeps only the folded dock's room, so opening and folding don't move it. Turn it off to have the chat make room again.
  Folded, it's the same rail of tiles; the "changed" tile opens the Changes tab. Colours, fonts and corners come from the theme (Yggdrasil's, else SillyTavern's). Tiles and Classic stay available.
- **Weather in the open dock (1.8.2):** one line under the location (with its change dot and lock), no longer also a tile in the status row; date, time and present share that row.
- **Health** (Health, Injuries, Condition…) shows as a red line on the card, in every view.

## 1.7: the dock's tiles design and weather behind the chat
- **Layout → Scene banner → Dock design: Tiles** (the default; *Classic* keeps the 1.6 dock).
  - **Folded:** a rail of tiles on the edge, top to bottom: date, time (clock and time passed), location, weather, who is present; the change count and the edit button at the bottom. Any tile opens the dock.
  - **Open:** date, clock, weather and present tiles, the location, "changes this turn", the main cast as cards (changed ones ringed; click a card to open or fold it), NPCs folded in one line.
  - A pull tab on the chat side folds and opens it. The chat leaves room for the dock and the tab.
  - Avatars: the character's own (by name) or your persona's; initials on a colour otherwise.
  - A Health/Injuries/Condition field on a character shows as a red line, even on a folded card. A Thoughts field stays hidden until you click "Show …'s thoughts" (its text in "changes this turn" too).
- **Layout → Weather behind the chat**: rain, storms, snow, mist, stars on clear nights, a sun glow on clear days, and warm light at dawn and dusk, read from the newest tracker's Weather and Time. "Rain thinning, thunder passed" counts the leading weather that's still happening.
  - Effects Off / Subtle / Full; Indoors Faint / Hidden / The same (guessed from the Location); Motion follows the system's reduce-motion setting, or always still / always moving; tint with the accent colour.

## Install
Copy the `SillyTavern-TrackerStyles` folder (manifest.json directly inside it) to
`SillyTavern/public/scripts/extensions/third-party/`, then reload SillyTavern.
Settings: Extensions → **Tracker Styles**.

## What it styles
- **Top line** (`.trk-pills`, `.trk-present`): ledger, chips, outline, banner, tiles, plain, tags,
  scroll, terminal, frost, storybook, table, timeline, ticker, dossier, game HUD, index card or neon,
  with label and icon switches and a "who is present" switch.
- **Fold button** (the `<summary>`): ledger, chips, banner, bar, centred, link, wax seal (scroll),
  prompt (terminal), frost, fleurons (storybook), table header, timeline stop, ticker, folder tab
  (dossier), HUD button, pinned tab (index card) or neon; your own button text; optionally start open.
- **Inside** (`.mes_tracker_characters`, `.trk-card`, `.trk-name`, `.trk-row`, `.trk-k`, `.trk-v`,
  `.trk-npc`): ledger, chips, banner, outline, stacked, compact, framed, aged paper (scroll), readout
  panels (terminal), frost, character notes (storybook), table (characters as columns, fields as
  rows), rail (timeline), one line each (ticker), typed sheets (dossier), name plates and slots
  (game HUD), pinned index cards or neon; card width; show NPCs.
- **Divider** (`<hr class="trk-hr">` after the tracker): hidden, line, double, fade, ornament,
  fading line with an ornament, three ornaments, dashed, dotted, wavy, tapered, a short bar, or
  blank space.
- Each part has its own accent, text, fill, line and label colour (plus name colour for cards).

Seventeen presets set all three parts: Ledger, Chips, Banner, Minimal, Framed, Bold, Scroll,
Terminal, Frost, Storybook, Table, Timeline, Ticker, Dossier, Game HUD, Index cards and Neon.
Changing a part shows "Mixed".

**Storybook** reads the top line as a sentence: it adds "later" after the first item (so an
elapsed time like "15 minutes" reads "— 15 minutes later —") and "With" before who is present.
**Ticker** puts the fold button at the end of the top line. **Timeline** turns its track
vertical on narrow screens.

## Template it expects
```html
<div class="tracker_default_mes_template">
  <div class="trk-pills"><span class="trk-pill"><strong>Time:</strong> {{Time}}</span> …</div>
  <div class="trk-present"><span class="trk-pill"><strong>Present:</strong> …</span></div>
  <details><summary><span>Tracker</span></summary>
    <div class="mes_tracker_characters">
      <div class="trk-card"><div class="trk-name">…</div>
        <div class="trk-row"><span class="trk-k">Outfit:</span><span class="trk-v">…</span></div></div>
      <div class="trk-card trk-npc">…</div>
    </div>
  </details>
</div>
<hr class="trk-hr">
```
The icons follow the order of the top-line pills: hourglass, clock, pin, cloud, then info.

## Scene banner (Layout tab, 1.4)
A strip above the chat showing the newest tracker: time (with the elapsed time), place, weather,
how many are present, and how many fields changed in the latest message. Click it, or the arrow,
for a sheet of details over the chat: who is present, the main cast's cards and the NPCs, with a
dot on each field that changed. The pen opens that message's tracker in Tracker Enhanced (to edit
or regenerate it). The sheet closes with the arrow, Escape, or when you click into the message box.

**Banner design (1.5):** "Your tracker style" (the default) puts your tracker blocks' own design in
the banner: the line shows a copy of the newest block's top line (Elapsed, Time, Location, Weather,
then Present as the last pill; when they don't fit on one line the banner grows a second line) and
the sheet a copy of the whole block, opened, so the Style, Top line, Cards, colour and size
settings all apply there too. Change dots are added to the values that changed. On a phone the line
stays compact and the styled top line moves into the sheet. Until the newest block has been drawn,
the plain design stands in. "Plain" is the theme-coloured design from 1.4.

It reads the trackers Tracker Enhanced stores on each message (`chat[i].tracker`) and its field list
(`trackerDef`), so nothing in Tracker Enhanced changes. Settings:
- **Under the messages:** a "changes this turn" strip on the newest message (default) or on every
  message (each compared with the tracker before it), the full
  tracker on the newest message only, nothing, or the full tracker on every message.
- **NPCs in the details:** in full, names only (click one for the rest), or hidden.
- **Mark what changed**, **Glow**, and the **Change colour**.

Everything follows the theme in use: Tracker Styles' accent if you set one, otherwise Yggdrasil's
look (accent, surface, text, muted text, lines, radii, shadow, heading and UI fonts, and its warm
colour for changes), otherwise SillyTavern's own theme colours. A see-through theme background is
kept nearly opaque so the details stay readable over the chat.

As the chat gets narrower the date drops first (the sheet then repeats time, place and weather in
full), then weather becomes an icon. At 1000px or less it is one tappable line: time · place ·
head count.

## Settings
Laid out like Yggdrasil's: the **Style** preset at the top, then tabs for **General** (text size,
accent, reset and import), **Layout** (the scene banner), **Top line**, **Fold button**, **Cards** and **Divider**. Each part's tab
has its style, its switches, **Spacing** (space above and below, in lines, or the style's own) and
its colours. Sections fold away from their title bar; the last tab used is remembered.

## Pop-out window
The window icon in the panel's header opens the settings in a floating window you can move
and resize (on phones it fills most of the screen). Its close button, or "Put them back here",
returns them to the Extensions panel.

## Floating window and dock (1.6)
Layout → **Show as** picks how the scene shows: the banner above the chat, a **floating window**, or a
**dock** beside the chat. The three buttons on the banner, window and dock switch between them too.
- **Floating window:** drag it by its title bar, resize it from the corner, and shrink it to its title
  bar with the minimise button. Its place and size are remembered on each device.
- **Dock:** a panel on the right (or left: the ⇄ button, or **Dock side**) that narrows the chat to
  make room. **Dock width** sets its size. The arrow folds it to a thin strip on the edge.
- Both show the scene (styled top line, or time / place / weather rows in the plain design) and the
  full details together, scrolling. The NPC, change-mark and under-the-messages settings apply as in
  the banner.
- At 1000px wide or less, both fall back to the banner.

## Tracker Enhanced window fix (1.5.2)
When you switch to a chat that has no tracker yet (a new chat, for example), Tracker Enhanced leaves
its Tracker window showing the previous chat's tracker. If that window is open, Tracker Styles
reopens it on the new chat's last message (empty tracker), or closes it if the chat has no messages.
It works through Tracker Enhanced's own window and wand-menu item (`#trackerEnhancedInterface`,
`#tracker-ui-item`, `#trackerInterfaceClose`); if an update renames those, the fix just stops.

## Settings and Asgard Rail (now Yggdrasil)
Settings are stored in `extension_settings.trackerStyles`. On first run they're taken from the
Asgard Rail profile you changed most, without its colours, so they follow your current theme.
**Import from Yggdrasil** copies a chosen profile's settings, colours included.

## Files
```
index.js    settings, <html> classes, colour variables, divider CSS, fold text, scene banner, settings panel
style.css   the tracker styles (html.tks-on …), the scene banner (#tks-banner) and the settings panel
```

## Thoughts everywhere, and gallery portraits (1.10)
**Thoughts** (Cards → Thoughts): main characters' private thoughts now show in every design, not only
the Cast and Tiles docks: the tracker blocks under the messages (any style; Tracker Styles adds the
row from the stored tracker, so Tracker Enhanced's template doesn't change), the banner, the floating
window, the Classic dock and the change strips. Choose *behind a button* (default), *shown* or *not
shown*. They are never sent to the story either way.

**Portraits from the card's gallery**: in the Cast dock (the portrait button on a character's details)
or the Tiles dock ("Portrait from the gallery"), pick any picture from the card's Gallery for that
character. The choice is kept per card. Without a choice, a gallery picture named after the character
is used automatically: `Thor.png`, `Thor - armour.png`, `thor_2.webp`, or any name containing
`[Thor]` or `#Thor` (a file with a [tag] counts only for the names it tags). Otherwise the character's
own avatar, as before. In a group chat every member's gallery is used.

## Shared portraits (1.11)

Characters without a card of their own (Natasha, Bruce…) can have one portrait for every chat.

- **Shared folder.** Put pictures in `data/default-user/user/images/Tracker Portraits` (the folder name is a setting on the Layout tab). The same naming rules apply as for card galleries: `Natasha.png`, `Bruce - lab coat.png`, or `[Natasha]` / `#Natasha` anywhere in the name. Matching uses the full name or the first name.
- **Picker.** The dock's portrait button shows "This card's gallery" and "Shared portraits". Choose whether a pick applies **in every chat** (the default) or **on this card only**. "Back to automatic" clears both.
- **Add pictures.** This button in the picker uploads into the shared folder and, unless you untick the box, names the files after the character (`Kara.png`, `Kara 2.png`…), so they're used automatically.
- **Order.** Pick on this card → pick for every chat → named in this card's gallery → named in the shared folder → the character's own avatar.

**1.11.1:** The Cast and Tiles docks follow the Thoughts setting too. **Shown** opens thoughts there (the button hides them again for the session), **Button** keeps them behind the button, and **Off** leaves them out of the docks.
