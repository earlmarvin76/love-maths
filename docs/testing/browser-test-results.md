# Love Maths browser test evidence

## Test method

The app was served locally and exercised in a Playwright-controlled Chromium
browser. Keyboard actions were used for operation selection and answer
submission. Viewport checks used 320, 375, 768, and 1280 CSS pixels.

The desktop (1280x900) and mobile (375x812) browser screenshots were captured
and attached to the task conversation. The screenshot tool does not expose a
workspace file path, so those captures are not stored in this report's folder.
The SVGs in `docs/wireframes/` and `docs/mockups/` are design visuals, not
screenshots of the running page.

## Results

| Test | Steps | Expected result | Outcome |
| --- | --- | --- | --- |
| Initial load | Open `index.html` through the local server | Game renders with a question and zeroed scores | Pass |
| Addition | Select Addition, enter the sum, press Enter | Correct score increases | Pass |
| Subtraction | Select Subtraction, enter the difference, press Enter | Correct score increases with non-negative operands | Pass |
| Multiplication | Select Multiplication, enter the product, press Enter | Correct score increases | Pass |
| Division | Select Division, enter the quotient, press Enter | Positive whole-number quotient is accepted | Pass |
| Incorrect answer | Enter an incorrect value and press Enter | Incorrect score increases and correct answer is reported | Pass |
| Keyboard operation selection | Use Shift+Tab to reach operation controls and Enter to select | The focused operation starts a new question | Pass |
| Keyboard focus | Tab to an operation control | A visible focus outline is present | Pass |
| Answer field name | Inspect the accessibility tree | Number input is named "Your answer" | Pass |
| Responsive layout | Check 320, 375, 768, and 1280 pixel widths | Page has no horizontal overflow | Pass |
| Stylesheet | Load the page and inspect its stylesheet | Local CSS loads and is parsed by Chromium | Pass |
| Design preview iframes | Open `docs/design-preview.html` and inspect its three titled frames | Each frame loads its local SVG; no horizontal overflow at 320, 375, 768, or 1280 pixels | Pass |

All four correct-answer flows completed with four correct answers and zero
incorrect answers. A separate incorrect-answer check incremented the incorrect
counter once.

## Static validation

- **HTML:** W3C Nu checker returned an empty `messages` array for `index.html`
  and `docs/design-preview.html`.
- **JavaScript:** `node --check assets/js/script.js` completed successfully.
- **CSS:** The W3C CSS validator returned an internal error for the submitted
  stylesheet. No formal CSS-validator pass is claimed; CSS loading and viewport
  behaviour were checked in Chromium instead.

## Coverage limits

These results do not replace testing on physical phones, other browser engines,
or with a screen reader. Formal colour-contrast measurements and a successful
W3C CSS validation remain to be completed.
