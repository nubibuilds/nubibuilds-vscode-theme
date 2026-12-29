# NubiShell

![NubiShell: four dark terminal themes for VS Code, showing the same code in Phosphor, Root, Prism and Moss](images/NubiShell_Cover_Four.png)

Four dark colour themes for Visual Studio Code with a green hacker-terminal
look. Contrast is kept high enough to read comfortably and low enough not to
glare during long sessions.

| Theme | Character |
| --- | --- |
| **NubiShell Root** | The modern terminal. Keywords are green, strings are a warm sand, functions are cyan. Start here. |
| **NubiShell Phosphor** | The classic green CRT. Code is told apart by shades of green; warm colours are kept for numbers, constants, warnings and errors. |
| **NubiShell Moss** | A yellow-green on a lighter background. The softest of the four, for long sessions. |
| **NubiShell Prism** | Full colour on Phosphor's background. Every role has its own hue, brackets have six separate colours, and the palette is checked for colour blindness. |

NubiShell was called **NubiBuilds Dark** up to version 0.1.2. The old themes
(Dark, Dark Void and Dark Float) were replaced, so after updating you need to
pick a theme again.

There is no light theme and no High Contrast theme.

Previews in 20 languages, plus Phosphor, Moss and Prism, are in
[images/README.md](images/README.md).

## Palette

| Role | Root | Phosphor | Moss | Prism | Used for |
| --- | --- | --- | --- | --- | --- |
| Background | `#111916` | `#0c140e` | `#1b211a` | `#0c140e` | The whole window: editor, tabs, side bar, panel, terminal, activity bar, status bar, title bar |
| Surface | `#0d1411` | `#0a110c` | `#171c16` | `#0a110c` | Menus, suggestions, hovers and other pop-ups |
| Bar | `#0a100d` | `#080d09` | `#131812` | `#080d09` | Headers inside pop-ups and peek views |
| Divider | `#1c2621` | `#16241a` | `#272e25` | `#16241a` | Soft lines between the parts of the window |
| Text | `#b9c6be` | `#98c8a1` | `#c1c7b6` | `#bad0bd` | Default text and variables |
| Bright text | `#d3ddd6` | `#b3dfba` | `#d3d8c8` | `#d1e4d4` | Parameters, active and selected UI text |
| Dim | `#8aa092` | `#759f7f` | `#9da893` | `#81a688` | Comments, secondary text |
| Accent | `#5fd08a` | `#58d67c` | `#a3c471` | `#61e293` | Keywords, focus, cursor, active indicators, success, added |
| String | `#dcc48a` | `#8fb562` | `#d7c18c` | `#e6d17f` | Strings, inline code |
| Function | `#74c3d8` | `#bfe6c3` | `#7cbfae` | `#87bef7` | Functions and methods |
| Type | `#aecf5f` | `#5fcfb4` | `#d6d57c` | `#8ae2e6` | Classes, types, attributes, decorators |
| Number | `#e59c6e` | `#d9b25c` | `#e2a077` | `#e29a5e` | Numbers, booleans, constants, enum members |
| Property | `#93d0b4` | `#b4d68c` | `#a3c598` | `#ada2d6` | Object properties, CSS property names, JSON/YAML keys |
| Module | `#5cc7b2` | `#4fbf9a` | `#86c3a0` | `#61be9a` | Namespaces, regular expressions, escapes |
| Tag | `#e47f7d` | `#58d67c` | `#de928c` | `#f8907f` | HTML and XML tags |
| Amber | `#e0b45c` | `#d9b25c` | `#dcb35f` | `#deb251` | Warnings, search matches, modified |
| Cyan | `#74c3d8` | `#6cc8c8` | `#7cb8c4` | `#69c2e0` | Links, information, renamed |
| Coral | `#e47f7d` | `#e08d72` | `#de928c` | `#e8796c` | Errors, deleted |
| Violet | `#b5a4e3` | `#b3a3d6` | `#b9a8cf` | `#b3a3d6` | Merge conflicts |

Prism splits up a few roles that share a colour in the other themes: keywords
`#8dda93`, parameters `#f0b5ce`, `this`/`self` `#f7a3a8`, decorators `#cb97c3`,
operators `#8cacad` and the text selection `#2b62b8`. Its bracket levels are
`#d6c58c`, `#c490bb`, `#74c1f0`, `#9bcca1`, `#e3956d` and `#70c6c7`.

Colour is never the only signal. Comments, parameters, decorators and built-in
symbols are italic; deprecated symbols are struck through; active tabs and
panels carry an accent line; errors and warnings come with icons and squiggles.

## Install

From the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=danaharliansyah.nubibuilds-dark):

- In VS Code, open the Extensions view (`Ctrl+Shift+X`, or `Cmd+Shift+X` on macOS),
  search for **NubiShell** and click **Install**.
- Or open Quick Open (`Ctrl+P`, or `Cmd+P` on macOS), paste this command and press
  Enter:

  ```text
  ext install danaharliansyah.nubibuilds-dark
  ```

- Or from a terminal:

  ```sh
  code --install-extension danaharliansyah.nubibuilds-dark
  ```

From a packaged file, downloaded from
[GitHub Releases](https://github.com/nubibuilds/nubibuilds-vscode-theme/releases):

```sh
code --install-extension nubibuilds-dark-<version>.vsix
```

Then open the Command Palette, run **Preferences: Color Theme** and choose
**NubiShell Root**, **NubiShell Phosphor**, **NubiShell Moss** or
**NubiShell Prism**. Or set it in `settings.json`:

```jsonc
{
  "workbench.colorTheme": "NubiShell Root"
}
```

## Recommended settings

```jsonc
{
  // The default, "configuredByTheme", already turns this on: the theme enables
  // semantic highlighting and provides semantic token colours.
  "editor.semanticHighlighting.enabled": true,
  // Six bracket colours taken from the palette.
  "editor.bracketPairColorization.enabled": true,
  // Draws an amber line on tabs with unsaved changes.
  "workbench.editor.highlightModifiedTabs": true
}
```

## Development

All colours are defined once, in `scripts/build-theme.mjs`. The four theme
files in `themes/` are generated from it; do not edit them by hand. Each
command below runs for all four themes. To work on one, set `NUBI_VARIANT` to
`root`, `phosphor`, `moss` or `prism`.

```sh
npm ci            # once, for the language check
npm run build     # regenerate the four files in themes/
npm run check     # contrast, coverage, vision and language checks; non-zero exit on failure
npm run package   # build, check, then create the .vsix
```

The only dependency is [Shiki](https://shiki.style), for the grammars in the
language check. It is not part of the packaged extension. Packaging downloads
`@vscode/vsce` through `npx`.

GitHub Actions runs the same steps on every push to `main` and on every pull
request ([.github/workflows/check.yml](.github/workflows/check.yml)). The run
also fails if the files in `themes/` do not match `npm run build`, and it keeps
the packaged `.vsix` as a downloadable artifact for 14 days.

To try the theme without installing it, open this folder in VS Code and press
`F5` (**Run Extension**). An Extension Development Host opens on the `samples/`
folder, which has one realistic file per supported language.

- `scripts/check-contrast.mjs` computes WCAG contrast for text on every surface,
  for syntax colours on top of the transparent layers (selection, search
  matches, diff lines, the debug execution line), for non-text indicators and
  for text on coloured backgrounds. It also checks that the main syntax
  categories are far enough apart (CIE76 ΔE of at least 12).
- `scripts/check-coverage.mjs` checks that every colour ID in the theme exists
  in the official Theme Color Reference (`scripts/official-color-ids.json` is a
  snapshot of that page), that the required IDs, token scopes and semantic
  tokens are present, that the whole window shares one background, and that
  every colour value comes from the palette.
- `scripts/check-vision.mjs` simulates protanopia, deuteranopia and tritanopia
  for Prism and checks that the main syntax roles, the error, warning,
  information and success colours, and neighbouring bracket levels stay apart.
- `scripts/check-languages.mjs` runs the samples in
  `scripts/language-cases.mjs` through 46 TextMate grammars and checks that each
  token gets the right Prism colour without a language server.

## Known limitations

- **No High Contrast variant.** The theme does not set `contrastBorder` or
  `contrastActiveBorder`, so VS Code's own High Contrast themes are unaffected.
- **Webviews and extension UI** are only partly themed. Extensions that draw
  their own interface receive the theme's colours as CSS variables but decide
  for themselves how to use them.
- **Extension colours.** Prism sets the colours that Error Lens, GitLens and
  GitHub Pull Requests offer to themes. Better Comments, Git Graph, Todo Tree,
  Indent Rainbow and Code Spell Checker take theirs from their own settings,
  which a theme cannot change. The default `//` tag of Better Comments
  (`#474747`) is hard to read on these backgrounds.
- **Colour blindness.** Prism keeps the main roles apart, but not every pair of
  its fourteen syntax colours. Comments and HTML tags, for example, are close
  for protanopia and differ by italics and angle brackets.
- **C# attributes** use the type colour without a language server, because the
  grammar does not tell them apart from types.
- **Conditional breakpoints and logpoints** share the breakpoint colour. VS Code
  has no separate colour IDs for them; they differ by icon shape.
- **The diff editor has no "changed line" colour.** A change is shown as a
  removed line plus an inserted line. Amber marks modified lines in the gutter.
- **The Secondary Side Bar** has no colour IDs of its own and uses the Side Bar
  colours.
- The integrated terminal may adjust text colours on its own when
  `terminal.integrated.minimumContrastRatio` is above 1 (the default is 4.5).
