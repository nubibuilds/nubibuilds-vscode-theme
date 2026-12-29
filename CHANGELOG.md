# Changelog

## 0.4.0 (2026-12-29)

- New theme: **NubiShell Prism**, full colour on Phosphor's background. Every
  syntax role has its own hue, including parameters, `this`/`self` and
  decorators, and the six bracket levels have separate colours.
- Prism is checked for protanopia, deuteranopia and tritanopia, has a clearer
  text selection, and colours file-level constants like numbers.
- Prism colours more tokens correctly without a language server in C#, Swift,
  Kotlin, Haskell, PowerShell, TOML, INI, dotenv, HTTP files and Angular
  templates.
- Prism sets the colours that Error Lens, GitLens and GitHub Pull Requests offer
  to themes.
- Root, Phosphor and Moss are unchanged.
- New cover that shows all four themes.

## 0.3.0 (2026-12-29)

- The whole window now shares one background. The activity bar, side bar, panel,
  terminal, status bar, title bar and tab strip use the editor colour in all
  three themes; before, they were darker.
- The lines between those parts are softer.
- Set the shell and card outline colours of VS Code's Modern UI, so they follow
  the same background and lines.
- Menus, suggestions and other pop-ups are unchanged, and so are the syntax
  colours.
- New cover and previews that show the shared background.

## 0.2.0 (2026-12-29)

The extension is now called **NubiShell**. The extension ID is unchanged
(`danaharliansyah.nubibuilds-dark`), so existing installs update as usual.

- Three new themes replace the old ones: **NubiShell Root**, **NubiShell
  Phosphor** and **NubiShell Moss**. Each has its own palette; the old themes
  differed only in their backgrounds.
- **NubiBuilds Dark**, **Dark Void** and **Dark Float** are gone. If one of them
  was selected, choose a new theme with **Preferences: Color Theme**, and rename
  any `[NubiBuilds Dark]` block in `workbench.colorCustomizations`.
- Easier on the eyes: body text contrast drops from 13.5:1 to about 9.5–10:1, and
  strings are no longer the brightest green on screen.
- Keywords are green instead of violet.
- The editor is now the lightest area; the side bar and bars are darker.
- Punctuation and bracket pairs use calmer colours.
- With semantic highlighting, local `const` variables read as plain text instead
  of being coloured like numbers.

## 0.1.2 (2026-11-26)

- README: install from the Visual Studio Marketplace (Extensions view, Quick Open
  or the `code` CLI).
- README: link the previews, list the bright text colour (`#e8f1ea`) in the
  palette, and correct the note on `editor.semanticHighlighting.enabled`.
- Cover: the five dots now show the green accent and the four supporting
  colours (amber, cyan, coral, violet).
- The themes are unchanged.

## 0.1.1 (2026-11-15)

- Add the extension icon.

## 0.1.0 (2026-11-14)

First release.

- Three dark themes from one palette: **NubiBuilds Dark**, **NubiBuilds Dark
  Void** (one flat background) and **NubiBuilds Dark Float** (lighter editor).
- Workbench colours for 837 colour IDs per theme, all checked against the official Theme
  Color Reference.
- TextMate token rules and semantic token rules that share one palette.
- All 16 ANSI terminal colours.
- Build script with a single palette, plus automated contrast and coverage
  checks.
- Sample files for 21 languages and formats, an ANSI colour script and a Git
  status fixture.
