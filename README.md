# Love Maths

Love Maths is a small, responsive arithmetic practice game. Choose an operation,
solve the generated question, and keep track of correct and incorrect answers.

- **Live website:** [earlmarvin76.github.io/love-maths](https://earlmarvin76.github.io/love-maths/)
- **Repository:** [github.com/earlmarvin76/love-maths](https://github.com/earlmarvin76/love-maths)

## Project purpose and audience

The project provides a quick way for learners to practise addition, subtraction,
multiplication, and division in a browser. Its simple controls and immediate
feedback are intended for anyone who wants short, informal arithmetic practice.

## User stories

- As a learner, I want to choose an operation so I can practise the skill I want.
- As a learner, I want new questions after each answer so I can keep practising.
- As a learner, I want immediate right-or-wrong feedback and score totals so I
  can track my progress.
- As a keyboard user, I want to choose an operation and submit an answer without
  using a mouse.
- As a mobile user, I want the controls and question to fit a narrow screen.

## Features

- Four selectable operation modes: addition, subtraction, multiplication, and
  division.
- Random operands from 1 to 25.
- Subtraction questions use the larger operand first and have non-negative
  answers.
- Division questions are generated with positive whole-number answers.
- Answers can be submitted with the **Submit Answer** button or the **Enter**
  key.
- Immediate feedback and separate correct/incorrect score counters.
- Responsive layout for narrow and wide screens.
- Keyboard-visible focus styling and an accessible name for the answer field.

## UX design

### Wireframes

The low-fidelity desktop and mobile wireframes show the content order and
controls before visual styling.

![Desktop and mobile wireframes](docs/wireframes/game-layout.svg)

### Whole application structure

This implementation wireframe maps the complete page structure to the
responsibilities of the three front-end files. Read it left to right: HTML
provides the elements and IDs, CSS styles those elements and handles breakpoints,
and JavaScript connects user actions to question generation, answer checking,
and score updates.

![HTML, CSS, and JavaScript structure wireframe](docs/wireframes/whole-structure.svg)

Open the [design preview page](docs/design-preview.html) to view the diagrams
inside responsive, titled iframe panels.

### Mockups

These visual mockups apply the slate and pale blue-grey palette and the four
operation colours to the proposed desktop and mobile layouts.

![Desktop and mobile mockups](docs/mockups/game-layout.svg)

The SVGs above are design mockups, not screenshots of a live browser session.
Functional and responsive test results are recorded in
[the browser test evidence](docs/testing/browser-test-results.md).

### Visual design

- Slate text (`#445361`) and a pale blue-grey game panel (`#E6ECF0`) keep the
  question area distinct from the page background.
- Green, blue, orange, and red identify the four operation controls.
- Raleway is loaded for the page typography; Font Awesome provides the
  operation icons.
- The layout keeps the question, answer field, submit control, and scores
  together in one game area.

## Accessibility

- The page has a main heading and native button and number-input controls.
- Each operation can be reached and activated with the keyboard.
- Keyboard focus is visible on the operation buttons.
- The answer input has a programmatic label.
- The layout was checked at mobile, tablet, and desktop viewport widths.

Screen-reader behaviour, formal colour-contrast ratios, and physical-device
testing have not been independently evaluated yet.

## Testing

The detailed test cases and recorded outcomes are in
[docs/testing/browser-test-results.md](docs/testing/browser-test-results.md).

| Area | Check | Result |
| --- | --- | --- |
| HTML | W3C Nu checker run against `index.html` | Pass - no messages returned |
| JavaScript | `node --check assets/js/script.js` | Pass |
| Arithmetic | Browser-tested all four operations with correct answers | Pass |
| Keyboard | Operation selection and answer submission using keyboard | Pass |
| Focus | Keyboard focus indicator on operation buttons | Pass |
| Responsive layout | 320, 375, 768, and 1280 pixel viewports | Pass - no horizontal overflow |
| CSS | Browser stylesheet loading and responsive rendering | Pass |
| CSS validator | W3C CSS validator submission | Incomplete - validator returned an internal error |

The CSS validator's internal error is not a CSS pass or a CSS failure. The
stylesheet loaded in the browser and its responsive rules were exercised, but
the formal CSS validation should be repeated when the validator is available.

## Run locally

This is a static site and does not need a package installation or build step.
From the project directory, start a local web server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deployment

The project is deployed with GitHub Pages:

1. Push the site files to the repository's `main` branch.
2. In GitHub, open **Settings > Pages**.
3. Select **Deploy from a branch**, choose `main` and the repository root (`/`).
4. Save, wait for the Pages deployment, then open the live website link above.

## Project structure

```text
.
├── index.html
├── README.md
├── fav.ico
├── assets/
│   ├── css/style.css
│   ├── js/script.js
│   └── images/logo/logo.png
└── docs/
    ├── design-preview.html
    ├── design-preview.css
    ├── mockups/game-layout.svg
    ├── testing/browser-test-results.md
    └── wireframes/
        ├── game-layout.svg
        └── whole-structure.svg
```

## Credits

- [Font Awesome](https://fontawesome.com/) supplies the arithmetic icons.
- [Google Fonts](https://fonts.google.com/) supplies the Raleway font.
- The README structure was informed by the documentation approach in
  [The Swimming Club](https://github.com/earlmarvin76/the-swimming-club);
  the project-specific content here describes Love Maths.
