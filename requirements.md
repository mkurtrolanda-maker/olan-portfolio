# OLAN Portfolio — Product Requirements

## Product shape
- One-page static portfolio with the existing welcome, attention, about me, creative journey, videos, EBOOK, and footer experiences.
- Existing section navigation and search behavior remain intact.
- Gallery Plus(+) stays after EBOOK but is hidden on first visit.

## Secret achievements
- A compact enchievements control sits immediately beside the top search bar.
- The status panel lists `bored spam` and `death logo`.
- `bored spam` counts three consecutive activations of the ATTENTION! navigation link. Any other actionable control resets the streak. On the third activation, show the centered text `2 LIVES 2 ROUNDS`, then refresh once and persist the achievement in browser storage.
- `death logo` starts when the footer end-logo is clicked. Show the supplied `gameover-alt.mp4` full-screen. When playback reaches the end, persist the achievement and refresh once.
- Each achievement is one-time per browser storage. Once unlocked, repeating its trigger does not replay the secret flow.
- Gallery Plus(+) becomes visible only after both achievements are unlocked.
- Achievement descriptions show atmospheric clues only; they must not reveal the exact visitor actions.
- A successful unlock gives immediate visual feedback and a short browser-generated sound before the one-time refresh.

## Compatibility
- Keep the site responsive for desktop and mobile.
- Reuse the existing black/white archive visual language, EBOOK-style dark presentation gradients, and symbol font.
- Do not add Gallery Plus(+) to the table of contents or search results.
- Gallery Plus(+) includes two additional, separate presentation panels for the supplied Blender and operating-system PPTX files, each with its own download control and the same visual treatment as HARDWARE Presentation and Aqidatunna.
- Gallery Plus(+) includes a `my Notes` subsection with one separate panel per supplied DOCX file, using the same panel design and an `open in new tab` control like EBOOK.
- The supplied Blender and operating-system PPTX panels also use `open in new tab`; HARDWARE result.rar and Aqidatunna DOCX retain their download controls.
