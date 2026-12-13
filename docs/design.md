# Design and behavior

The source is the [Project page in Figma](https://www.figma.com/design/uf813qk3GbsOaogDpBeDUu/LUMPY?node-id=0-1).
The linked canvas defines two languages, three width references and dedicated
prototype states. The Thumbnail page is repository-independent.

| Figma reference | English  | Russian |
| --------------- | -------- | ------- |
| 1440 px         | `17:556` | `8:622` |
| 1024 px         | `17:739` | `8:358` |
| 360 px          | `17:922` | `8:886` |

The layout uses the supplied palette, Manrope, JetBrains Mono and seven
photographs. Figma images were exported as AVIF and WebP variants at 480,
960 and 1536 px without baking text or gradients into the artwork. The complete
monogram comes from the Figma brand component and also supplies the browser icon. CSS adapts the crop at each
width, and controls and copy can reflow between the references.

The header stays visible while scrolling. Scene tabs support arrows and
Home/End. Frequently asked questions use expandable native summaries. The
request, menu and case overlays use native modal dialogs with Escape and focus
restoration. Reduced-motion mode skips the optional intro and scene dissolve.

The default URLs use the skip-intro flow. Open `/?intro=1` or
`/ru/?intro=1` for the two temperature frames. The footer links the alternate
language and replays the intro. These web navigation controls supplement the
Figma presentation flows.

Compare the production build to each source frame at its reference width.
Exercise selection, expanded answers, both form states, each case dialog and
the mobile menu. Check keyboard focus, text wrap, image crops and footer
wordmark at intermediate widths.
