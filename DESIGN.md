---
name: simpleauto
description: Mill-aluminum rating plate for a solar telemetry node, its twin, and the support plan.
colors:
  ink: "#1A2420"
  ink-soft: "#3A4741"
  mill: "#C5C7C0"
  plate: "#E4E6DF"
  amber: "#E0A12A"
  amber-hot: "#EAB23D"
  meter: "#121816"
  meter-ink: "#D5E6DA"
  meter-live: "#8FD9AE"
  oxide: "#1B5C40"
  line: "#8A9188"
  danger: "#8C2F1B"
  input-bg: "#F4F5F0"
  groove: "#5C675F"
  field-stroke: "#6E756C"
  nav-rule: "#9AA097"
  track: "#3C4642"
  map: "#0E1412"
typography:
  display:
    fontFamily: "Literata, 'Iowan Old Style', Palatino, serif"
    fontSize: "clamp(2.45rem, 4.6vw, 4.15rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  page:
    fontFamily: "Literata, 'Iowan Old Style', Palatino, serif"
    fontSize: "clamp(2.5rem, 5.4vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Literata, 'Iowan Old Style', Palatino, serif"
    fontSize: "clamp(2rem, 4vw, 3.15rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Barlow Condensed, 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.8rem, 3vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "0.04em"
  stage:
    fontFamily: "Barlow Condensed, 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.1rem, 4vw, 3.3rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "0.04em"
  lede:
    fontFamily: "Literata, 'Iowan Old Style', Palatino, serif"
    fontSize: "1.28rem"
    fontWeight: 600
    lineHeight: 1.45
  body:
    fontFamily: "Literata, 'Iowan Old Style', Palatino, serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.6
  label:
    fontFamily: "Barlow Condensed, 'Arial Narrow', sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    letterSpacing: "0.08em"
    lineHeight: 1.2
  nav:
    fontFamily: "Barlow Condensed, 'Arial Narrow', sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    letterSpacing: "0.07em"
  action:
    fontFamily: "Barlow Condensed, 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.85rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.06em"
  button:
    fontFamily: "Barlow Condensed, 'Arial Narrow', sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.06em"
  meter:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "1.65rem"
    fontWeight: 400
    lineHeight: 1.1
    fontFeature: "tabular-nums"
  placeholder:
    fontFamily: "Barlow Condensed, 'Arial Narrow', sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.04em"
rounded:
  none: "0"
  fastener: "50%"
spacing:
  gutter: "1.6rem"
  section: "4.6rem"
  plate: "2rem"
  stack: "0.85rem"
  screw: "12px"
components:
  button-plate:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0.95rem 1.6rem 0.85rem"
  button-plate-hover:
    backgroundColor: "{colors.amber-hot}"
    textColor: "{colors.ink}"
  button-form:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1rem 0.75rem"
    width: "100%"
  button-form-hover:
    backgroundColor: "{colors.amber-hot}"
    textColor: "{colors.ink}"
  button-nav:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    padding: "0.28rem 0.7rem 0.18rem"
  button-nav-hover:
    backgroundColor: "{colors.amber-hot}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.input-bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.75rem"
  input-invalid:
    backgroundColor: "{colors.input-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.75rem"
  nav:
    backgroundColor: "{colors.mill}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    padding: "0.85rem 1.4rem"
  lang-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plate}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.28rem 0.55rem 0.16rem"
  card:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.8rem 1.5rem 1.5rem"
  meter:
    backgroundColor: "{colors.meter}"
    textColor: "{colors.meter-ink}"
    typography: "{typography.meter}"
    rounded: "{rounded.none}"
  pending:
    textColor: "{colors.ink}"
    typography: "{typography.placeholder}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.8rem"
  footer:
    backgroundColor: "{colors.meter}"
    textColor: "{colors.meter-ink}"
    padding: "2.4rem 1.6rem 2rem"
---

# Design System: simpleauto

## Overview

**Creative North Star: "The Pump-House Rating Plate"**

simpleauto is a rating plate bolted to mill-finish aluminum. The page is the mill. A lighter plate sits on it, held by four screws, and the sentence is engraved in green-black ink. One amber bar is the action. A dark meter is cut into the plate and is the only place a reading appears. The plate is a field instrument: direct, technical, and specific about the asset.

Density follows the plate. One column, hairline grooves, stamped labels, and an unbroken tie between node, platform, and plan. Spanish is the language on the plate; English is the same plate, switched by the ES/EN stamp. Three self-hosted faces do all the work. Literata engraves sentences, Barlow Condensed stamps labels and actions, and Fragment Mono sits inside the meter.

**Key Characteristics:**

- Mill ground (#C5C7C0), raised plate (#E4E6DF), engraved ink (#1A2420)
- One amber action (#E0A12A); oxide green (#1B5C40) for the wordmark, links, and sequence numerals
- Dark meter (#121816), live key ink (#8FD9AE), Fragment Mono figures in meter ink (#D5E6DA)
- Square plates, circular fasteners, 1px grooves
- Spanish by default; unknown facts stay on a dashed placeholder

## Colors

The palette is machined aluminum, engraved ink, one oxide identity, and one amber action. Instrument color stays inside the meter.

### Primary

- **Oxide Green** (#1B5C40): The identity accent. On the mill page it colors “auto” in the wordmark, text links, and the sequence numerals on the how-it-works rail. The consent checkbox uses it as its accent. It is the brand green, not a button fill.

### Secondary

- **Amber Action** (#E0A12A): The only action fill. It is the full-width plate bar, the form submit, the nav diagnosis stamp, the current stage block, text selection, and the meter’s “Demostración sintética” flag and slider thumb.
- **Amber Hot** (#EAB23D): The hover of every amber surface. Pressed amber shifts down 1px. Reduced motion drops that shift.

### Tertiary

- **Live Meter Ink** (#8FD9AE): Used only on the dark meter and on the footer when the footer borrows that well. It colors reading keys, the canal waterline, and “auto” in the footer wordmark. Numeric figures are meter ink, not live ink.

### Neutral

- **Engraved Ink** (#1A2420): Sentences, headings, the “simple” of the wordmark on the mill, stamps, and focus rings. Amber buttons and the current stage use this ink on amber.
- **Soft Engraving** (#3A4741): Secondary sentences on the plate: the aside under the claim, offer copy, stage copy, and the corner serial.
- **Mill Aluminum** (#C5C7C0): The page ground, the sticky nav, and the theme color. Scrollbar track matches it.
- **Raised Plate** (#E4E6DF): Nameplate, form card, mobile nav sheet, active language text, and “simple” in the footer wordmark.
- **Meter Window** (#121816): The recessed instrument and the footer band.
- **Meter Ink** (#D5E6DA): Figures, the demo note, and footer body copy inside the meter well.
- **Groove** (#8A9188): 1px rules under faults, the rail, stages, the spec sheet, and reach splits.
- **Hardware Groove** (#5C675F): Scrollbar thumb and the dashed border of an unfinished placeholder.
- **Nav Seam** (#9AA097): The 1px line under the sticky nav. It is a hair lighter than the body groove.
- **Field Fill** (#F4F5F0): Input, textarea, and select background.
- **Field Stroke** (#6E756C): The 1px border of fields. Focus replaces it with a 2px ink outline, offset 2px.
- **Slider Track** (#3C4642): The 2px range track inside the meter.
- **Map Well** (#0E1412): The footer map, one step darker than the meter.
- **Fault Red** (#8C2F1B): Form error text and the invalid field stroke.

Selection is amber with engraved ink. The scrollbar is a 12px hardware groove (#5C675F) with a 3px mill border.

### Named Rules

**The One Amber Rule.** Amber (#E0A12A) fills the plate bar, the form submit, the nav diagnosis stamp, the current stage, and the meter’s synthetic flag. Hover is amber-hot (#EAB23D). Sentences stay in engraved ink.

**The Meter Window Rule.** The meter (#121816) is a window in the plate. Live ink (#8FD9AE) marks reading keys and the waterline. Figures are Fragment Mono in meter ink (#D5E6DA), tabular, and labeled as a synthetic demonstration.

**The Oxide Rule.** Oxide (#1B5C40) is “auto” on the mill page, the link color, and the rail numerals. Links darken to engraved ink on hover. Oxide is not a second button.

## Typography

**Display Font:** Literata (with Iowan Old Style, Palatino, serif)
**Body Font:** Literata (with Iowan Old Style, Palatino, serif)
**Label/Mono Font:** Barlow Condensed (with Arial Narrow, sans-serif) for stamps; Fragment Mono (with ui-monospace, monospace) for meter figures

**Character:** Literata is the engraved sentence, heavy because only 600 and 700 are loaded. Barlow Condensed is the stamp: condensed, uppercase, tracked out. Fragment Mono is a meter face, used for nothing else. The wordmark is Literata 700 at 1.35rem with tracking -0.03em: “simple” in engraved ink, “auto” in oxide. On the footer meter, “simple” is plate and “auto” is live ink.

### Hierarchy

- **Display** (700, clamp(2.45rem, 4.6vw, 4.15rem), line-height 1.05, tracking -0.03em): The plate sentence. Max about 16ch. The named client under it is Literata 700 at clamp(1.25rem, 2vw, 1.55rem).
- **Page** (700, clamp(2.5rem, 5.4vw, 4.4rem), line-height 1.05, tracking -0.03em): Interior page titles, same engraving, slightly larger, max about 16ch.
- **Headline** (700, clamp(2rem, 4vw, 3.15rem), line-height 1.05, tracking -0.03em): Section titles. Max about 18ch. Headings use balanced wrapping.
- **Title** (600, clamp(1.8rem, 3vw, 2.4rem), line-height 0.95, tracking 0.04em, uppercase): Barlow stamps for node, platform, service, and sector names.
- **Stage** (600, clamp(2.1rem, 4vw, 3.3rem), line-height 0.95, tracking 0.04em, uppercase): The commercial steps — piloto, despliegue, plan.
- **Lede** (600, 1.28rem, line-height 1.45): The sentence under an interior title. Measure stays near 66ch.
- **Body** (600, 1.125rem, line-height 1.6): Default copy. Prose blocks cap at 66ch. Weight 600 is the body weight because Literata 400 is not loaded.
- **Label** (600, 1.05rem, tracking 0.08em, uppercase): Spec keys, the meter flag, and the language stamp. Field names use the same size at tracking 0.07em. The corner serial uses the same size at tracking 0.12em in soft engraving. Reading keys inside the meter are 1rem.
- **Placeholder** (500, 1.2rem, line-height 1.3, tracking 0.04em): The dashed unfinished plate. Barlow, not Literata.
- **Nav** (500, 1.2rem, tracking 0.07em, uppercase): Nav links. The current page is weight 600.
- **Action** (600, clamp(1.35rem, 2.4vw, 1.85rem), line-height 1, tracking 0.06em, uppercase): The plate bar. The form submit is the same stamp at a fixed 1.35rem.
- **Meter** (400, 1.65rem, line-height 1.1, tabular-nums): Fragment Mono figures only.

### Named Rules

**The Three Voices Rule.** Literata carries sentences. Barlow Condensed stamps labels, navigation, and actions in uppercase. Fragment Mono is the meter reading and nothing else.

**The Loaded Weight Rule.** Ship weights only: Literata 600 and 700, Barlow Condensed 500 and 600, Fragment Mono 400.

## Layout

The page is a single mill column. `main` grows inside a full-height column; the footer sits on the meter. Content columns — page head, zone, nameplate, contact — stop at 1120px and center. Side gutter is 1.6rem. A zone and the contact block open with 4.6rem of space above; the page head opens with 3.2rem. Sticky nav is the mill itself, with 0.85rem 1.4rem of padding, and anchors clear it by 4.2rem.

The nameplate is one grid: sentence, then the amber bar, then the meter. Copy padding is 2.1rem 2rem 0.2rem. The meter is a two-column window (figure 1.45, readings 0.8) with 220px minimum height. Node, platform, and plan sit on a five-track grid — text, tie, text, tie, text — with a 2px ink line between them. The commercial path is a stacked stage list; the current step is an amber block. Water is the long reach; energy and agriculture sit on a two-column split under one ground line. The spec sheet is a two-column definition list with a 8.5rem stamp column.

At 880px the meter stacks, ties turn into a vertical 2px line, and the reach pair, spec, stages, and footer become one column. At 768px the nav links collapse; the menu opens as a plate sheet under the bar, and the hamburger is a 44×40 ink-stroked control. At 600px the spec and stages go to one column, the booking frame drops from 720px to 640px, and the map from 180px to 150px.

### Named Rules

**The Plate Column Rule.** Keep the work in the 1120px column. Section rhythm is 4.6rem above and a 1.6rem gutter. The first plate is one surface: sentence, action, meter.

**The Tie Rule.** Node, platform, and plan are one chain joined by a 2px ink line with circular terminals. Below 880px the line turns vertical and the three parts stack. They do not become three matched cards.

## Elevation & Depth

Depth is a milled stack, not a floating-card system. The mill is the ground. The plate is lighter and lifts off it with a soft shadow. The meter is darker and recessed with an inset shadow. Screws are small domes. Nothing uses a hard offset shadow.

### Shadow Vocabulary

- **Plate lift** (`box-shadow: 0 16px 36px rgba(26, 36, 32, 0.18)`): The nameplate, ink-tinted and soft.
- **Card lift** (`box-shadow: 0 14px 30px rgba(26, 36, 32, 0.16)`): The form plate, slightly quieter.
- **Meter recess** (`box-shadow: inset 0 0 0 1px rgba(213, 230, 218, 0.18), inset 0 10px 24px rgba(0, 0, 0, 0.35)`): The instrument window. The hairline is meter ink at low opacity.
- **Screw dome** (`box-shadow: 0 1px 1px rgba(255, 255, 255, 0.45), inset 0 -1px 1px rgba(0, 0, 0, 0.45)`): The 16px fastener.
- **Thumb** (`box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4)`): The amber slider knob on the meter track.

### Named Rules

**The Milled Stack Rule.** Build depth as mill, then plate, then meter. Shadows are soft and ink-tinted. A plate is flat at the corners; the shadow only separates it from the mill.

## Shapes

Plates, bars, buttons, fields, the meter, and the nav are square. `border-radius: 0` is the plate. Circles belong to hardware: screws (16px, inset 12px, slot cut across the dome), tie terminals (8px with a 2px ink stroke and a mill fill), and the range thumb (22px, amber, with a 2px meter ring).

Grooves are 1px solid. Body sections use the groove (#8A9188). The nav seam is #9AA097. An unfinished fact uses a 1px dashed hardware groove (#5C675F). The hamburger and the language group are square ink outlines.

The screw dome runs from a light crown through aluminum to a dark rim (`#F7F7F2`, `#B7B9B0`, `#6D726C`, `#3E433F`) with a `#2A2E2B` slot. That gradient is the fastener, not a surface color.

### Named Rules

**The Square Plate Rule.** Plates, actions, fields, and the meter stay square. A circle is a screw, a tie terminal, or the slider thumb.

## Components

### Buttons

The action is a stamp, not a pill. Square, Barlow Condensed 600, uppercase, tracking 0.06em, engraved ink on amber.

- **Shape:** Square (0 radius).
- **Plate bar:** Full width of the nameplate, padding 0.95rem 1.6rem 0.85rem, size clamp(1.35rem, 2.4vw, 1.85rem). A 22px stroked arrow sits at the end, 2px engraved ink, no fill. Hover is amber-hot. Focus is a 2px ink outline inset 4px. Active translates 1px down.
- **Form submit:** The same stamp at 1.35rem, padding 0.85rem 1rem 0.75rem, full width of the form. Disabled drops to opacity 0.55 and loses the press shift.
- **Nav diagnosis:** A small amber stamp, padding 0.28rem 0.7rem 0.18rem, nav type at weight 500. Hover is amber-hot.

### Cards / Containers

- **Corner style:** Square.
- **Background:** Raised plate (#E4E6DF) on the mill.
- **Shadow strategy:** Plate lift on the nameplate; card lift on the form plate. See Elevation & Depth.
- **Border:** None on the plate itself. The amber bar and the meter are set into it.
- **Internal padding:** Nameplate copy 2.1rem 2rem 0.2rem. Form plate 1.8rem 1.5rem 1.5rem. Screws sit 12px in from each corner used. The form plate carries the top pair; the nameplate carries all four.
- **Serial:** The nameplate’s corner mark reads in Barlow, 1.05rem, tracking 0.12em, uppercase, soft engraving. It sits in the corner of the plate, clear of the sentence.
- **Current stage:** The active commercial step drops the hairline and fills with amber, padding 1.35rem 1.2rem 1.2rem. Its copy and links switch to engraved ink. Later steps return to the mill and a 1px groove.

### Inputs / Fields

- **Style:** Square field, fill #F4F5F0, 1px stroke #6E756C, padding 0.7rem 0.75rem. Type is Literata 600 at 1.08rem. The label above is a Barlow stamp, 1.05rem, tracking 0.07em, uppercase. The textarea is at least 96px and can grow vertically. The select keeps the square field and draws a 6px ink chevron.
- **Focus:** 2px engraved-ink outline, offset 2px. The range uses a 2px amber outline, offset 6px.
- **Error:** Error text is fault red (#8C2F1B) at 1.02rem. The invalid field stroke switches to fault red.
- **Disabled:** The submit at rest-disabled is opacity 0.55.
- **Slider:** A 2px track (#3C4642) and a 22px amber thumb with a meter ring. One control drives the demonstration level and the flow figure together.

### Navigation

The nav is a thin stamp on the mill, sticky, with a 1px seam (#9AA097). The wordmark is Literata 700 at 1.35rem, tracking -0.03em. Links are Barlow 500, 1.2rem, tracking 0.07em, uppercase; hover turns oxide; the current page is weight 600. Focus is a 2px ink outline, offset 3px.

The language control is two square stamps in a 1px ink group. The active language is ink fill with plate text, weight 600. ES is the default.

Below 768px, links hide behind a 44×40 hamburger (1px ink border, three 2px ink bars). The open menu is a plate sheet, each link padded 0.85rem 1.2rem with a faint ink rule between them. Escape and a link choice close it.

The footer inverts the plate: meter ground, meter ink copy, amber stamp “Canarias · España · Chile”, amber links, plate-and-live wordmark. The map sits in the map well (#0E1412), 180px tall.

### Meter

The meter is the signature instrument. Background #121816, inset recess, two columns. The figure is a canal section: oxide water (#1B5C40), a live waterline (#8FD9AE), and local wall fills that belong to that drawing. Readings stack as a live-ink key and a Fragment Mono figure. The amber flag says the numbers are a synthetic demonstration. A note in meter ink repeats that the control below moves them. The slider label is amber, Barlow, uppercase.

### Placeholder

An unknown cost, term, case, or photograph is a dashed plate: 1px dashed #5C675F, Barlow 500 at 1.2rem, tracking 0.04em, padding 0.7rem 0.8rem, max 38rem, on a faint white wash. On the amber stage the dash switches to engraved ink and the wash drops. The bracketed label stays visibly unfinished.

### Named Rules

**The Unfinished Plate Rule.** A number a visitor could mistake for a result is either a published fact or a dashed placeholder. Meter figures stay inside the meter, in meter ink, under the amber synthetic flag.

## Do's and Don'ts

### Do:

- **Do** set the page on mill aluminum (#C5C7C0) and raised surfaces on the plate (#E4E6DF).
- **Do** engrave sentences in Literata at the loaded weights, in engraved ink (#1A2420), with prose near 66ch.
- **Do** stamp navigation, labels, and actions in Barlow Condensed, uppercase.
- **Do** keep amber (#E0A12A) on the action surfaces listed in the One Amber Rule, and move hover to amber-hot (#EAB23D).
- **Do** recess readings in the meter (#121816): keys in live ink (#8FD9AE), figures in Fragment Mono and meter ink (#D5E6DA).
- **Do** color “auto” with oxide (#1B5C40) on the mill and with live ink on the footer meter.
- **Do** lead with Spanish. English is the same plate, switched by the language stamp.
- **Do** focus with a 2px ink outline, and theme selection and the scrollbar from amber, ink, mill, and the hardware groove.

### Don't:

- **Don't** set Fragment Mono, live ink, or meter ink outside the meter and the footer well.
- **Don't** round a plate, a button, a field, or the meter.
- **Don't** place a label above a heading. The heading is the engraved line; a serial belongs in the corner of a plate.
- **Don't** publish an invented client, litre, kilowatt-hour, price, or testimonial. Use the dashed placeholder.
- **Don't** use a hard offset shadow, a system display face, or a second action color beside amber.
- **Don't** turn node, platform, and plan into three equal cards. The tie is one line.
