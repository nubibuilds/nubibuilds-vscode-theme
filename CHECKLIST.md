# Checklist NubiShell

Status per 29 Desember 2026, versi 0.4.0 (disiapkan untuk rilis).

**Tanda:** `[x]` diimplementasikan dan lulus pemeriksaan otomatis · `[~]` hanya didukung sebagian, atau masih ada keputusan terbuka · `[ ]` belum.

**Uji manual 0.4.0 lolos.** Pemilik proyek melaporkan pada 29 Desember 2026 bahwa uji manual NubiShell Prism, yang mencakup extension (T16), selesai tanpa masalah. Laporannya untuk uji secara keseluruhan; hasil per langkah dan per extension tidak dicatat terpisah. Root, Phosphor dan Moss tidak berubah sejak 0.3.0.

**Uji manual 0.2.0 lolos.** Pemilik proyek melaporkan pada 29 Desember 2026 bahwa uji ketiga tema (Root, Phosphor, Moss) di VS Code lolos. Laporannya untuk uji secara keseluruhan; hasil per langkah tidak dicatat terpisah. Item yang merujuk langkah `→ T…` pertama kali ditandai `[x]` pada uji 14 November 2026 dengan palet lama (NubiBuilds Dark 0.1.x). Yang dibuktikan otomatis oleh `npm run check`: Color ID terdaftar resmi, warna dan gaya tiap kategori sesuai tabel, rasio kontras terpenuhi, dan semua nilai berasal dari palet.

**Yang masih terbuka:** tangkapan layar asli dari VS Code (T15); uji manual latar menyatu dari 0.3.0 (T1); 59 Color ID milik UI baru yang dibiarkan default. Lima item tetap `[~]` karena VS Code tidak menyediakan Color ID-nya atau memang tidak ada variannya: conditional breakpoint, logpoint, baris diff "diubah", date picker, dan High Contrast.

## NubiShell Prism (baru di 0.4.0)

Tema keempat, dipilih pemilik proyek dari tiga prototype (Prism, Aurora, Ember): penuh warna di atas latar Phosphor. Root, Phosphor dan Moss tidak berubah. Uji manual dan uji extension (T16) lolos menurut laporan pemilik proyek.

Aturan khusus Prism ada di balik `isPrism` di `scripts/build-theme.mjs`: celah grammar beberapa bahasa, `const` tingkat file berwarna konstanta, dan warna untuk extension. Seleksi memakai biru tua (30,5%), bukan aksen.

Hasil audit terhadap dokumen kebutuhan, 29 Desember 2026. `[~]` berarti ada bagian yang belum teruji atau di luar kendali tema:

| ID | Status | Bukti dan batasan |
| --- | --- | --- |
| SYN-001 TextMate scopes | [x] | `check:coverage` |
| SYN-002 Semantic tokens | [x] | 16 jenis punya aturan. Diuji dengan language server hanya untuk TypeScript |
| SYN-003 Token modifiers | [x] | `declaration`, `definition`, `abstract` dan `local` sengaja tanpa gaya sendiri |
| SYN-004 Konsistensi antarbahasa | [x] | `check:languages`: 357 token di 46 grammar. Atribut C# memakai warna tipe karena grammar-nya tidak membedakan |
| SYN-005 Fallback | [x] | VS Code 1.151 dengan semantic dimatikan: 92% karakter tetap sewarna |
| LNG-001 Bahasa | [x] | 20 bahasa pemrograman lewat grammar; 9 di antaranya juga dibuka di VS Code 1.151 (code-server) |
| LNG-002 Framework | [~] | React, Vue, Svelte, Angular, Astro, Blade lewat grammar. EJS belum diuji; Next.js, Nuxt, Tailwind belum dibuka langsung |
| LNG-003 Nested syntax | [x] | `check:languages` |
| LNG-004 File konfigurasi | [x] | JSON, JSONC, YAML, TOML, INI, dotenv, Dockerfile |
| EXT-001 Extension editor | [x] | 22 Color ID Error Lens ditetapkan dan lolos kontras; uji manual lolos → T16 |
| EXT-002 Extension Git | [~] | 52 Color ID GitLens dan GitHub Pull Requests ditetapkan; uji manual lolos → T16. Git Graph memakai warna sendiri, di luar kendali tema |
| EXT-003 Alat pengembangan | [x] | Grammar Docker, Prisma, HTTP lolos; uji manual lolos → T16 |
| EXT-004 Extension UI | [x] | Uji manual lolos → T16 |
| ACC-001 Kontras | [x] | `check:contrast`: 2.625 pemeriksaan, terendah 4,53:1 |
| ACC-002 Keterbacaan | [x] | Komentar 6,9:1, placeholder 5,1:1, nomor baris 3,5:1 |
| ACC-003 Buta warna | [~] | `check:vision`: peran utama minimal ΔE 9,9. Beberapa pasangan lain tetap dekat, mis. komentar dan tag HTML |
| ACC-004 Kenyamanan | [~] | Hanya bisa dinilai dengan pemakaian beberapa hari |
| ACC-005 Status interaksi | [x] | Kursor dan fokus 11,4:1. Latar baris aktif dan hover sengaja tipis (1,11:1) |

## Keputusan desain ulang 0.2.0

Pemilik proyek meminta semua tema dan namanya dirancang ulang dengan nuansa hijau terminal hacker, setelah kontras tema lama dinilai terlalu tinggi untuk sesi panjang. Dari prototype dipilih nama **NubiShell** dengan tiga tema:

| Tema | Karakter | Teks utama di editor |
| --- | --- | --- |
| **NubiShell Root** | Terminal modern; `keyword` hijau, `string` warna pasir | 10,1:1 |
| **NubiShell Phosphor** | CRT klasik; hampir semuanya hijau, warna hangat hanya untuk angka, konstanta, peringatan dan error | 9,9:1 |
| **NubiShell Moss** | Hijau lumut di latar yang lebih terang; paling lembut | 9,5:1 |

- ID extension tetap `nubibuilds-dark` supaya pengguna lama menerima pembaruan; hanya `displayName` yang berubah.
- Ketiga tema memakai aturan yang sama dan hanya berbeda palet serta kekuatan sorotan. Seluruh jendela (editor, tab, Activity Bar, sidebar, panel, terminal, Status Bar, Title Bar) memakai `bg` dan hanya dipisah garis samar `divider`, yaitu titik tengah `line` dan `bg`. `surface` dan `bar` dipakai menu, widget dan popup. Baris aktif memakai `hover`.
- Peran syntax (`keyword`, `string`, `func`, `type`, `number`, `property`, `module`, `operator`, `tag`) dipisah dari warna sinyal UI. Dulu keduanya memakai nama yang sama, mis. `amber` untuk tipe sekaligus peringatan.
- `variable.readonly` menjadi teks biasa. Dulu `const` lokal berwarna sama dengan angka, sehingga file TypeScript penuh warna oranye.
- `dim`, `operator`, dan beberapa warna Phosphor serta Moss sedikit lebih terang daripada di prototype supaya komentar tetap ≥ 4,5:1 di atas seleksi.

Kekuatan sorotan, disetel supaya semua warna syntax tetap ≥ 4,5:1 di atasnya, termasuk pada baris aktif:

| Sorotan | Root | Phosphor | Moss |
| --- | --- | --- | --- |
| Seleksi editor dan terminal | 11,5% | 10% | 12,5% |
| Sorotan kata, bracket matching | 11% | 10% | 12% |
| Match pencarian aktif | 12% | 11% | 13% |
| Match pencarian lainnya | 8% | 7,5% | 9% |
| Linked editing | 12% | 11,5% | 12,5% |
| Snippet tabstop | 11,5% | 10% | 13% |
| Baris diff + kata | 7,5% + 4% | 6,5% + 3,5% | 8% + 4,5% |
| Baris eksekusi debug | 12% | 11% | 13% |
| Stack frame terfokus, konflik merge | 11% | 10% | 12% |
| Merge editor: perubahan + kata | 8% + 4% | 7% + 3,5% | 8% + 4,5% |
| Merge editor: perubahan base + kata | 9% + 6% | 8% + 5% | 9% + 5% |

## Ringkasan pemeriksaan otomatis

| Ukuran | Root | Phosphor | Moss |
| --- | --- | --- | --- |
| Kegagalan `npm run check` | 0 | 0 | 0 |
| Pasangan kontras diperiksa | 2.265 | 2.265 | 2.265 |
| Pasangan teks terendah (minimum 4,5:1) | 4,58 | 4,56 | 4,54 |
| Komponen non-teks terendah (minimum 3:1) | 3,10 | 3,09 | 3,10 |
| Jarak kategori syntax terendah (ΔE minimum 12) | 15,71 | 12,23 | 12,30 |

Root, Phosphor dan Moss masing-masing menetapkan 842 Color ID, 54 aturan token TextMate (240 selector scope), dan 46 aturan semantic token. Prism menetapkan 842 Color ID yang sama ditambah 74 untuk extension, 61 aturan token (259 selector scope), dan 49 aturan semantic token.

### Verifikasi Color ID

Halaman Theme Color Reference berhasil dibuka pada 14 November 2026. 971 ID disalin ke `scripts/official-color-ids.json`, dan `check-coverage.mjs` menolak ID yang tidak ada di sana. **Tidak ada ID yang ditulis dari ingatan; tidak ada yang berstatus "belum diverifikasi".**

Yang tidak diverifikasi adalah perilaku tiap ID di VS Code yang terpasang (1.146.0). Beberapa ID di halaman itu mungkin lebih baru daripada versi tersebut; VS Code mengabaikan ID yang tidak dikenalnya.

### Warna baru di luar palet

- `shadow` `#000000`, selalu dengan alpha (40% atau 50%). Bayangan widget harus lebih gelap dari `bar`, warna tergelap di palet, jadi tidak ada warna palet yang bisa dipakai.

### Color ID yang sengaja dibiarkan default (129)

| Kelompok | Jumlah | Alasan |
| --- | --- | --- |
| `agents*`, `agent*`, `modern*`, `surface.*`, `activeSessionView.*`, `inactiveSessionView.*` | 59 | Bagian UI baru yang tidak tercakup checklist. Lima ID yang mengatur latar celah dan garis kartu Modern UI ditetapkan (`modernUI.shellBackground`, `modernUI.inactiveShellBackground`, `surface.border`, `modernActivityBar.border`, `modernPanel.border`). Untuk sisanya, saya tidak bisa memastikan komponen mana yang memakainya tanpa melihatnya, jadi tidak saya tebak |
| `editorIndentGuide.background2`–`6`, `activeBackground2`–`6`, dan dua ID lama tanpa angka | 12 | Hanya tingkat 1 yang dipakai; tingkat lain bawaan transparan. ID tanpa angka sudah usang |
| `testing.icon*.retired` | 6 | VS Code menurunkannya sendiri dari ikon tes yang sudah ditetapkan |
| `contrastBorder`, `contrastActiveBorder` | 2 | Khusus High Contrast; menetapkannya di tema biasa menggambar border di semua komponen |
| `editor.selectionForeground`, `editor.findMatchForeground`, `editor.findMatchHighlightForeground`, `terminal.selectionForeground`, `editorBracketMatch.foreground` | 5 | Kalau ditetapkan, warna syntax di bawah sorotan hilang |
| Border dan latar opsional (`editorError.background`, `editorWarning.border`, `tab.hoverBorder`, `menu.selectionBorder`, `diffEditor.insertedTextBorder`, dan sejenisnya) | 45 | Bawaannya "tidak digambar", dan itu yang diinginkan |

Daftar lengkapnya dicetak oleh `npm run check:coverage`.

---

## 1. Workbench UI

- [x] Activity Bar: `activityBar.background`, `.foreground`, `.inactiveForeground`, `.activeBorder`, `.activeBackground`, `.border`, `activityBarBadge.*`, `activityBarTop.*`, `activityErrorBadge.*`, `activityWarningBadge.*`
- [x] Primary Sidebar: `sideBar.background`, `.foreground`, `.border`, `.dropBackground`
- [x] Secondary Sidebar: tidak punya Color ID sendiri; memakai `sideBar.*`
- [x] Sidebar Title: `sideBarTitle.foreground`, `.background`, `.border`
- [x] Section header: `sideBarSectionHeader.background`, `.foreground`, `.border`
- [x] Panel dan Panel Tabs: `panel.background`, `.border`, `panelTitle.activeForeground`, `.activeBorder`, `.inactiveForeground`, `.border`, `panelTitleBadge.*`, `panelSection*`
- [x] Status Bar: `statusBar.*` (normal, debugging, noFolder), `statusBarItem.*` (hover, active, remote, error, warning, prominent, offline)
- [x] Title Bar dan Menu Bar: `titleBar.*`, `menubar.selectionBackground`, `.selectionForeground`
- [x] Command Center: `commandCenter.*`
- [x] Breadcrumbs: `breadcrumb.foreground`, `.background`, `.focusForeground`, `.activeSelectionForeground`
- [x] Notifications dan Notification Center: `notifications.*`, `notificationToast.border`, `notificationCenter.border`, `notificationCenterHeader.*`, `notificationLink.foreground`, `notifications{Error,Warning,Info}Icon.foreground`
- [x] **(tambahan)** Editor Groups dan Tabs: `editorGroup.*`, `editorGroupHeader.*`, `tab.*` (aktif, tidak aktif, hover, unfocused, modified, `lastPinnedBorder`, `dragAndDropBorder`, selected), `sideBySideEditor.*`
- [x] **(tambahan)** Scrollbar: `scrollbar.shadow`, `scrollbarSlider.background`, `.hoverBackground`, `.activeBackground`
- [x] **(tambahan)** Kontrol dasar: `focusBorder`, `foreground`, `disabledForeground`, `descriptionForeground`, `errorForeground`, `icon.foreground`, `selection.background`, `widget.shadow`, `widget.border`, `sash.hoverBorder`
- [x] **(tambahan)** Tombol, checkbox, radio, toggle, badge, progress bar: `button.*`, `checkbox.*`, `radio.*`, `inputOption.*`, `actionBar.toggledBackground`, `badge.*`, `progressBar.background`
- [x] **(tambahan)** Tautan dan teks: `textLink.*`, `textCodeBlock.background`, `textBlockQuote.*`, `textPreformat.*`, `textSeparator.foreground`
- [x] **(tambahan)** Label keybinding: `keybindingLabel.*`

Kriteria:

- [x] Kontras latar dan teks memadai (semua pasangan teks workbench ≥ 4,5:1)
- [x] Indikator aktif jelas → T1 (kontras garis indikator ≥ 3:1 sudah lulus)
- [x] Ikon dan badge terbaca → T1 (kontras teks badge sudah lulus)
- [x] Hover, focus dan active bisa dibedakan → T1
- [x] Header dan border konsisten → T1
- [ ] Seluruh jendela satu latar, dipisah garis samar `divider` → T1. **Perlu diuji ulang di VS Code**, dengan dan tanpa Modern UI; kesamaan warnanya sudah diperiksa `check-coverage.mjs`
- [x] Tab aktif berbeda jelas dari yang tidak aktif → T1
- [x] Status debugging berbeda dari normal → T10 (latar `amber`, sudah lulus kontras)
- [x] Error, warning dan informasi tidak hanya dibedakan lewat warna → T7, T14 (ikon dan squiggle milik VS Code; tema tidak bisa menjaminnya)

## 2. File Explorer

- [x] Latar dan teks Explorer: `sideBar.background`, `sideBar.foreground`
- [x] Root workspace/folder: `sideBarSectionHeader.*`
- [x] Nama folder dan file: `sideBar.foreground`, `list.*`
- [x] Folder expanded dan collapsed: panah memakai `icon.foreground`; ikon folder berasal dari file icon theme, bukan dari tema warna → T2
- [x] Selected item: `list.activeSelectionBackground`, `.activeSelectionForeground`, `.activeSelectionIconForeground`, `list.inactiveSelection*`
- [x] Focused item: `list.focusBackground`, `.focusForeground`, `.focusOutline`, `.focusAndSelectionOutline`, `.inactiveFocusOutline`
- [x] Hover state: `list.hoverBackground`, `.hoverForeground`
- [x] Active/open file: state selection di atas
- [x] File modified (belum disimpan): Explorer tidak menandainya; tandanya ada di tab (`tab.activeModifiedBorder`, titik) dan di Open Editors → T1
- [x] File decorations: `list.errorForeground`, `list.warningForeground`, `gitDecoration.*`
- [x] Indentation guides: `tree.indentGuidesStroke` (aktif, `borderStrong`), `tree.inactiveIndentGuidesStroke` (`line`)
- [x] Context menu: `menu.background`, `.foreground`, `.selectionBackground`, `.selectionForeground`, `.separatorBackground`, `.border`
- [x] Inline actions: `toolbar.hoverBackground`, `toolbar.activeBackground`, `icon.foreground`
- [x] Drag-and-drop: `list.dropBackground`, `list.dropBetweenBackground`, `sideBar.dropBackground`
- [x] **(tambahan)** Hasil filter di tree: `list.highlightForeground`, `list.focusHighlightForeground`, `list.filterMatchBackground`, `.filterMatchBorder`, `listFilterWidget.*`
- [x] **(tambahan)** Item error dan warning: `list.errorForeground`, `list.warningForeground`, `list.invalidItemForeground`

Kriteria:

- [x] Struktur folder mudah dipindai → T2
- [x] Selected, focused dan hovered bisa dibedakan → T2
- [x] Status file mudah dikenali → T2, T9
- [x] Indentation guides terlihat tanpa mengganggu teks → T2
- [x] Ikon dan teks terbaca di tiap tingkat nesting → T2

## 3. Editor

- [x] Latar dan teks: `editor.background`, `editor.foreground`
- [x] Nomor baris: `editorLineNumber.foreground` (`faint`, ≥ 3:1, pengecualian), `.activeForeground` (`fg`)
- [x] Baris aktif: `editor.lineHighlightBackground`; `editor.lineHighlightBorder` dibuat transparan
- [x] Kursor: `editorCursor.foreground`, `editorMultiCursor.*`
- [x] Seleksi teks: `editor.selectionBackground`, `.inactiveSelectionBackground`, `.selectionHighlightBackground`
- [x] Sorotan kata dan occurrence: `editor.wordHighlight{,Strong,Text}Background` dan `…Border`
- [x] Bracket matching: `editorBracketMatch.background`, `.border`
- [x] Indentation guides: `editorIndentGuide.background1`, `.activeBackground1`
- [x] Whitespace dan karakter kontrol: `editorWhitespace.foreground`, `editorUnicodeHighlight.*`
- [x] Minimap dan slider: `minimap.*`, `minimapSlider.*`, `minimapGutter.*`
- [x] Rulers: `editorRuler.foreground`
- [x] Kontrol code folding: `editorGutter.foldingControlForeground`, `editor.foldBackground`, `editor.foldPlaceholderForeground`
- [x] Overview ruler: `editorOverviewRuler.*`
- [x] Gutter: `editorGutter.addedBackground`, `.modifiedBackground`, `.deletedBackground` dan varian `Secondary`
- [x] Sticky scroll: `editorStickyScroll.*`, `editorStickyScrollHover.background`, `editorStickyScrollGutter.background`
- [x] Inline decorations: `editorCodeLens.foreground`, `editorInlayHint.*`, `editorGhostText.foreground`, `editor.inlineValues*`, `git.blame.editorDecorationForeground`
- [x] Diff editor: `diffEditor.*`, `diffEditorGutter.*`, `diffEditorOverview.*`, `multiDiffEditor.*`
- [x] Merge editor: `merge.*` (current `accent`, incoming `cyan`, common `violet`), `mergeEditor.*`
- [x] **(tambahan)** Bracket pair colorization: `editorBracketHighlight.foreground1`–`6`, `.unexpectedBracket.foreground`, `editorBracketPairGuide.*`
- [x] **(tambahan)** Squiggle dan kode tak terpakai: `editorError.foreground`, `editorWarning.foreground`, `editorInfo.foreground`, `editorHint.foreground`, `editorUnnecessaryCode.opacity`
- [x] **(tambahan)** Inlay hints, CodeLens, ghost text: lihat "Inline decorations"
- [x] **(tambahan)** Find widget, peek view, tautan: `editorWidget.*`, `peekView*`, `editorLink.activeForeground`
- [x] **(tambahan)** Linked editing, snippet tabstop, kode terlipat: `editor.linkedEditingBackground`, `editor.snippet*`, `editor.foldBackground`

Catatan: `editor.foldBackground` tidak boleh buram, jadi dipakai `line` 36%, yang di atas `bg` menghasilkan warna yang hampir sama dengan `hover`.

Kriteria:

- [x] Teks, baris aktif, nomor baris dan kursor jelas → T3
- [x] Seleksi tidak menghilangkan keterbacaan syntax → T3 (angka: semua warna syntax ≥ 4,5:1 di atas seleksi, termasuk pada baris aktif). Satu kasus tidak dipaksakan: sorotan kata **ditumpuk** dengan seleksi pada baris aktif memberi `dim` sekitar 3,6–3,7:1; ini hanya mengenai komentar yang sekaligus tersorot dan terseleksi
- [x] Bracket pasangan mudah ditemukan → T3
- [x] Error, warning, breakpoint dan perubahan Git bisa dibedakan → T3, T9, T10
- [x] Minimap, scrollbar dan overview ruler tidak mendominasi → T3
- [x] Diff dan merge membedakan perubahan dengan jelas → T9

## 4. Syntax highlighting

Semua item di bawah diverifikasi otomatis terhadap tabel bagian 4 spesifikasi (75 scope contoh: warna dan gaya huruf harus persis). Yang diperiksa adalah aturan tema, bukan hasil tokenisasi grammar tiap bahasa.

- [x] Komentar (`comment`, `punctuation.definition.comment`; dokumentasi: tag `storage.type.class.jsdoc`, `keyword.other.documentation`, `keyword.other.phpdoc`; nama parameter `variable.other.jsdoc`)
- [x] Keyword (`keyword`, `storage`, `storage.type`, `storage.modifier`, `keyword.control`, `keyword.operator.new`, `keyword.operator.expression`)
- [x] Variabel (`variable`, `variable.other.readwrite`) · [x] Parameter (`variable.parameter`)
- [x] Fungsi · [x] Method (`entity.name.function`, `variable.function`, `meta.function-call.generic`, `support.function`)
- [x] Class · [x] Interface · [x] Type dan type alias (`entity.name.type.*`, `entity.name.class`, `entity.other.inherited-class`, `support.class`, `support.type`)
- [x] Enum dan enum member (`entity.name.type.enum`; `variable.other.enummember`)
- [x] String dan template literal (`string`, `string.template`, `punctuation.definition.template-expression`)
- [x] Angka · [x] Boolean, null, undefined · [x] Konstanta (`constant.numeric`, `constant.language`, `variable.other.constant`, `support.constant`)
- [x] Operator (`keyword.operator`) · [x] Tanda baca dan delimiter (`punctuation`, `meta.brace`)
- [x] Properti objek (`variable.other.property`, `variable.other.object.property`, `meta.object-literal.key`)
- [x] Import dan export (`keyword.control.import`, `.export`, `.from`)
- [x] Decorator/annotation (`entity.name.function.decorator`, `punctuation.decorator`, `meta.decorator …`, `storage.type.annotation`, `meta.attribute.rust`)
- [x] Regular expression (`string.regexp`, `constant.character.escape`, `constant.other.character-class.regexp`, `keyword.operator.quantifier.regexp`)
- [x] Simbol bawaan/support (`support.function`, `support.class`, `support.type`, `support.constant`, `support.variable`: warna kategori + italic)
- [x] **(tambahan)** Tag, atribut, komponen (`entity.name.tag`, `entity.other.attribute-name`, `support.class.component`) · selector, properti, nilai CSS · kunci JSON/YAML (`support.type.property-name.json`, `entity.name.tag.yaml`) · Markdown (`markup.*`) · diff (`markup.inserted`, `.deleted`, `.changed`) · `invalid.illegal`, `invalid.deprecated`

Keputusan yang perlu diketahui:

- Bracket pair colorization (menyala secara bawaan) menimpa warna `operator` untuk kurung.
- `invalid.deprecated` hanya diberi coretan; warnanya tetap warna asal.
- Tanda `$` pada variabel PHP dan shell diberi warna variabel, bukan warna tanda baca.

Bahasa uji: file contoh ada untuk semuanya dan sudah dilihat di editor (T4).

- [x] TypeScript (`sample.ts`) · [x] JavaScript (`sample.js`) · [x] TSX dan JSX (`sample.tsx`, `sample.jsx`) · [x] HTML (`sample.html`) · [x] CSS dan SCSS · [x] JSON dan JSONC · [x] Markdown dan MDX · [x] Python · [x] Java (`Sample.java`) · [x] Go · [x] Rust · [x] PHP · [x] SQL · [x] YAML · [x] XML · [x] Shell/Bash · [x] Dockerfile → semuanya T4

MDX tidak punya grammar bawaan di VS Code; perlu extension MDX supaya `sample.mdx` diwarnai.

Kriteria:

- [x] Kategori utama konsisten dan mudah dibedakan → T4
- [x] Terbaca pada kode padat dan bersarang → T4
- [x] Komentar, string, keyword, fungsi, tipe, properti dan variabel tidak mirip (ΔE terendah 12,23 di Phosphor; minimum 12)
- [x] Terbaca pada bahasa tertanam → T4 (`sample.html`, `sample.md`, `sample.php`)
- [x] Warna tidak bergantung pada satu bahasa → T4. Scope khusus bahasa (Go, Rust, PHP, SQL, YAML) ditulis dari pengetahuan tentang grammar-nya, bukan dari hasil Inspect Tokens; uji manual tidak menemukan token yang salah warna

## 5. Semantic highlighting

Tiap token di bawah punya aturan di `semanticTokenColors`, dan warna serta gayanya dibandingkan otomatis dengan aturan TextMate untuk jenis token yang sama (24 pasangan).

- [x] class · [x] interface · [x] enum · [x] function · [x] method · [x] property · [x] variable · [x] parameter
- [x] type · [x] namespace · [x] keyword · [x] decorator · [x] operator · [x] macro · [x] enumMember
- [x] Modifier declaration: sengaja tanpa aturan (warna dan gaya asal); pemeriksaan memastikan aturan itu memang tidak ada
- [x] readonly (`variable.readonly` → teks biasa; `property.readonly` tetap `property`) · [x] static (tebal) · [x] async (italic) · [x] deprecated (coret) · [x] defaultLibrary (italic) · [x] modification (garis bawah)

Tambahan untuk language server tertentu: `typeParameter`, `struct`, `typeAlias`, `trait`, `union`, `record`, `builtinType`, `selfParameter`, `clsParameter`, `selfKeyword`, `lifetime`, `annotation`, `attribute`, `magicFunction`, `number`, `boolean`, `string`, `regexp`, `escapeSequence`, `formatSpecifier`, `comment`, `event`, `modifier`, `constParameter`.

Kriteria:

- [x] Melengkapi TextMate, bukan palet yang bertentangan (dibandingkan otomatis)
- [x] Token dengan makna berbeda bisa dibedakan saat language server menyediakannya → T5
- [x] Modifier diperlakukan konsisten → T5
- [x] Fallback layak saat semantic highlighting tidak tersedia → T4, T5

Perbedaan yang disengaja: nama `const` di deklarasinya berwarna `number` menurut TextMate dan teks biasa menurut semantic (`variable.readonly`). Akibatnya konstanta seperti `MAX_ITEMS` di TypeScript tidak menonjol saat semantic menyala.

## 6. Terminal

- [x] Latar (`terminal.background` = `bg`) · [x] Teks (`terminal.foreground`) · [x] Kursor (`terminalCursor.foreground`, `.background`) · [x] Seleksi (`terminal.selectionBackground`, `.inactiveSelectionBackground`)
- [x] ANSI Black · [x] Red · [x] Green · [x] Yellow · [x] Blue · [x] Magenta · [x] Cyan · [x] White: 16 ID `terminal.ansi*`, normal ≠ bright untuk tiap pasangan
- [x] **(tambahan)** `terminalCommandDecoration.*`, `terminal.findMatch*`, `terminal.tab.activeBorder`, `terminal.border`, `terminalStickyScroll.*`, `terminalOverviewRuler.*`, `terminalSymbolIcon.*`

Bright black memakai `muted`. ANSI black memakai `line` dan dikecualikan dari syarat kontras teks.

Kriteria:

- [x] 16 slot ANSI punya nilai yang disengaja
- [x] Prompt, output dan seleksi terbaca → T6
- [x] Normal dan bright bisa dibedakan → T6
- [x] Diuji pada output error, log dan alat command-line → T6 (`samples/ansi.sh` di terminal VS Code)

## 7. Panel dan output

- [x] Problems: `problemsErrorIcon.foreground`, `problemsWarningIcon.foreground`, `problemsInfoIcon.foreground`, `list.*`
- [x] Output: `outputView.background`, `outputViewStickyScroll.background`, scope `token.info-token`, `token.warn-token`, `token.error-token`, `token.debug-token`
- [x] Debug Console: `debugConsole.infoForeground`, `.warningForeground`, `.errorForeground`, `.sourceForeground`, `debugConsoleInputIcon.foreground`
- [x] Terminal: bagian 6
- [x] Ports: `ports.iconRunningProcessForeground`, `list.*`, `tree.table*`
- [x] Test Results: `testing.*` ditetapkan, tetapi butuh extension penyedia tes untuk diuji → T7

Kriteria:

- [x] Latar dan teks konsisten → T7
- [x] Error, warning, info dan success dikenali → T7
- [x] Tab aktif dan tidak aktif berbeda → T1, T7
- [x] Output panjang mudah dibaca → T7

## 8. Search & Replace

- [x] Search input · [x] Replace input: `input.background`, `.foreground`, `.border`, `.placeholderForeground`
- [x] Hasil pencarian: `list.*`, `search.resultsInfoForeground`, `badge.*`
- [x] Match highlight: `editor.findMatchHighlightBackground`, `.findMatchHighlightBorder`, `searchEditor.findMatch*`
- [x] Match aktif: `editor.findMatchBackground`, `editor.findMatchBorder`
- [x] Kontrol replace: `button.*`, `toolbar.*`, `inputOption.*`
- [x] Dekorasi pencarian di editor: `editor.findRangeHighlightBackground`, `editorOverviewRuler.findMatchForeground`, `minimap.findMatchHighlight`
- [x] Riwayat pencarian: tidak punya Color ID sendiri; isinya tampil di input yang sama → T8
- [x] **(tambahan)** `inputOption.activeBackground`, `.activeBorder`, `.activeForeground`, `.hoverBackground`; `inputValidation.{info,warning,error}{Background,Foreground,Border}`; placeholder `muted` (≥ 4,5:1 di atas latar input)

Kriteria:

- [x] Kontras input dan hasil memadai
- [x] Match aktif berbeda dari lainnya → T8 (beda alpha kecil; pembeda utamanya border penuh)
- [x] Sorotan terbaca di atas syntax (semua warna syntax ≥ 4,5:1 di atas kedua jenis match)
- [x] Fokus pada input dan kontrol jelas → T8

## 9. Source Control (Git)

- [x] Source Control view: `list.*`, `badge.*`, `input.*`, `button.*`
- [x] Modified (`gitDecoration.modifiedResourceForeground`, `amber`) · [x] Added (`.addedResourceForeground`, `accent`) · [x] Deleted (`.deletedResourceForeground`, `coral`) · [x] Renamed (`.renamedResourceForeground`, `cyan`) · [x] Merge conflict (`.conflictingResourceForeground`, `violet`)
- [x] Dekorasi Git di Explorer: ID yang sama
- [x] Baris diff ditambah: `diffEditor.insertedLineBackground`, `.insertedTextBackground`, `diffEditorGutter.insertedLineBackground`
- [x] Baris diff dihapus: `diffEditor.removedLineBackground`, `.removedTextBackground`, `diffEditorGutter.removedLineBackground`
- [~] Baris diff diubah: **didukung sebagian.** Diff editor tidak punya Color ID untuk "diubah"; perubahan tampil sebagai baris dihapus + ditambah. `amber` dipakai untuk baris yang diubah di gutter editor, minimap dan overview ruler
- [x] Inline diff: ID diff yang sama; `inlineChatDiff.*`, `inlineEdit.*`
- [x] **(tambahan)** Untracked (`accent`), ignored (`faint`), submodule (`teal`), stage (`stageModified`, `stageDeleted`); grafik riwayat `scmGraph.*`

Kriteria:

- [x] Added, modified, deleted dan conflict bisa dibedakan → T9
- [x] Dekorasi konsisten antara Explorer, Source Control dan editor (warna yang sama dipakai untuk `gitDecoration.*`, `editorGutter.*`, `minimapGutter.*`, `editorOverviewRuler.*`); tampilannya → T9
- [x] Diff tidak mengurangi keterbacaan kode (angka: ≥ 4,5:1 untuk baris + kata); kesan visual → T9
- [x] Informasi perubahan tidak hanya lewat warna → T9 (huruf M/A/U/D/R dan coretan berasal dari VS Code)

`samples/git-states/setup.sh` sudah dijalankan di folder sementara dan menghasilkan semua status di atas.

## 10. Debugging

- [x] Breakpoint: `debugIcon.breakpointForeground` (`coral`)
- [~] Conditional breakpoint: **didukung sebagian.** VS Code tidak punya Color ID terpisah; ia memakai `debugIcon.breakpointForeground` dengan bentuk ikon berbeda. Warna `amber` dari spesifikasi **tidak bisa diterapkan**
- [x] Baris eksekusi: `editor.stackFrameHighlightBackground` (`amber`), `debugIcon.breakpointCurrentStackframeForeground` (`amber`), `editor.focusedStackFrameHighlightBackground`
- [x] Debug toolbar: `debugToolBar.background`, `.border`, `debugIcon.{start,continue,pause,stop,restart,stepOver,stepInto,stepOut,stepBack,disconnect}Foreground`
- [x] Debug Console: bagian 7
- [x] Variables view · [x] Watch view: `debugTokenExpression.*`, `debugView.valueChangedHighlight`
- [x] Call Stack: `debugView.stateLabel*`, `debugView.exceptionLabel*`, `list.*`
- [x] Status bar debug: `statusBar.debuggingBackground`, `.debuggingForeground`, `.debuggingBorder`, `commandCenter.debuggingBackground`
- [x] Nilai variabel inline: `editor.inlineValuesForeground` (`muted`), `.inlineValuesBackground` (`hover`), ≥ 4,5:1
- [~] **(tambahan)** Warna token debug `[x]`, breakpoint nonaktif `[x]` (`debugIcon.breakpointDisabledForeground`), exception widget `[x]` (`debugExceptionWidget.*`); **logpoint didukung sebagian**: sama seperti conditional breakpoint, tidak ada Color ID, jadi `cyan` tidak bisa diterapkan

Kriteria:

- [x] Baris eksekusi jelas → T10
- [x] Breakpoint dan conditional breakpoint mudah dibedakan → T10 (hanya lewat bentuk ikon)
- [x] Nilai inline tidak mengaburkan kode → T10
- [x] State debugging terlihat tanpa mengganggu status lain → T10

## 11. IntelliSense dan language widgets

- [x] Suggest widget · [x] Suggest list: `editorSuggestWidget.background`, `.border`, `.foreground`, `editorSuggestWidgetStatus.foreground`
- [x] Suggestion terpilih: `editorSuggestWidget.selectedBackground`, `.selectedForeground`, `.selectedIconForeground`
- [x] Detail/dokumentasi suggest: `editorWidget.*`, `textLink.*`, `textCodeBlock.background`
- [x] Parameter hints · [x] Signature help: `editorHoverWidget.*`, `editorWidget.*`
- [x] Hover widget: `editorHoverWidget.background`, `.foreground`, `.border`, `.highlightForeground`, `.statusBarBackground`
- [x] Sorotan teks yang cocok: `editorSuggestWidget.highlightForeground`, `.focusHighlightForeground`, `list.highlightForeground`
- [x] Code Actions/Quick Fix: `editorActionList.*`
- [x] Lightbulb: `editorLightBulb.foreground` (`amber`), `editorLightBulbAutoFix.foreground` (`cyan`), `editorLightBulbAi.foreground` (`violet`)
- [x] **(tambahan)** `symbolIcon.*`, 33 ID, mengikuti warna kategori syntax

Kriteria:

- [x] Suggestion aktif jelas → T11
- [x] Detail dokumentasi punya hierarki → T11
- [x] Sorotan cocok tidak mengganggu → T11
- [x] Widget terbaca di atas editor → T11 (kontras teks lulus; pemisahan dari kode bergantung pada border `line` dan bayangan)

## 12. Dialogs, menus dan notifications

- [x] Quick Input · [x] Quick Open · [x] Command Palette: `quickInput.*`, `quickInputTitle.background`, `quickInputList.*`, `pickerGroup.*`, `keybindingLabel.*`
- [x] Context menus: `menu.*`
- [x] Dropdowns: `dropdown.background`, `.listBackground`, `.foreground`, `.border`
- [x] Modal dialogs · [x] Confirmation dialogs: dialog custom memakai `editorWidget.*`, `button.*`, `widget.shadow`. Di macOS dialog bawaannya native dan tidak dikendalikan tema → T12
- [x] Input boxes: `input.*`, `inputValidation.*`
- [x] Notification toast · [x] Notification center: bagian 1
- [x] Progress indicators: `progressBar.background`

Kriteria:

- [x] Popup dan dialog terpisah dari konten di belakangnya → T12
- [x] Item terpilih, hover dan focus jelas → T12
- [x] Input, placeholder, label dan pesan validasi terbaca (kontras lulus); tampilan → T8, T12
- [x] Tombol dan aksi destruktif dikenali → T12. VS Code tidak punya Color ID untuk tombol destruktif; pembedanya teks dan ikon dialog

## 13. Widgets dan specialized UI

- [x] Breadcrumb picker: `breadcrumbPicker.background`
- [x] Color picker: tidak ada Color ID khusus; mengikuti `editorHoverWidget.*` dan `editorWidget.*` → T13
- [~] Date picker: **tidak berlaku.** VS Code tidak punya date picker bawaan dan tidak ada Color ID-nya
- [x] Tree view · [x] List view · [x] Table view: `list.*`, `tree.indentGuidesStroke`, `tree.inactiveIndentGuidesStroke`, `tree.tableColumnsBorder`, `tree.tableOddRowsBackground`
- [x] Settings editor · [x] Settings search: `settings.*`
- [x] Extension Marketplace · [x] Extension details: `extensionButton.*`, `extensionBadge.*`, `extensionIcon.*`
- [x] Welcome/Get Started: `welcomePage.*`, `walkThrough.embeddedEditorBackground`, `walkthrough.stepTitle.foreground`
- [x] Chat view: `chat.*`, `inlineChat.*`, `inlineChatInput.*` ditetapkan; ID `agents*` dibiarkan default (lihat tabel di atas) → T13
- [x] Notebook/Jupyter · [x] Interactive Window: `notebook.*`, `notebookStatus*Icon.foreground`, `notebookScrollbarSlider.*`, `interactive.*`
- [x] Testing view: `testing.icon*`, `testing.runAction`, `testing.peek*`, `testing.message.*`, `testing.covered*`, `testing.uncovered*`
- [x] Timeline view: tidak punya ID sendiri; memakai `list.*`
- [x] Webview / UI milik extension: **keterbatasan, bukan kegagalan.** Tema hanya menyediakan variabel CSS; extension menentukan sendiri pemakaiannya → T13
- [x] **(tambahan)** `charts.*`, `chart.*`, `gauge.*`, ikon hasil tes, `banner.*`, `keybindingTable.*`

Kriteria:

- [x] Komponen bawaan mengikuti palet → T13
- [x] Tree, list, table dan settings punya state selection/focus yang jelas → T13
- [x] UI extension diuji representatif → T13
- [x] Keterbatasan webview dicatat (di sini dan di `README.md`)

## 14. Accessibility dan visual states

- [x] Kontras teks terhadap latar: 2.265 pasangan per tema (2.625 untuk Prism) dihitung, 0 gagal
- [x] Focus indicator: `focusBorder` = `accent`, ≥ 3:1 di atas `bg`, `surface`, `bar`, `hover`, `selectionList`
- [x] State navigasi keyboard: `list.focusOutline`, `list.focusAndSelectionOutline`, `list.inactiveFocusOutline`, `statusBarItem.focusBorder`, `activityBar.activeFocusBorder`
- [x] Selection (`selectionList` + teks `hi`) · [x] Hover (latar `hover`) · [x] Active (teks `hi` + garis `accent`)
- [x] Disabled: `disabledForeground` = `muted`, ≥ 4,5:1 di `bg`, `surface`, `bar`, `hover`
- [x] Error (`coral`) · [x] Warning (`amber`) · [x] Information (`cyan`) · [x] Success (`accent`)
- [~] High Contrast: **tidak ada varian HC.** Tema tidak menetapkan `contrastBorder` atau `contrastActiveBorder` (dipastikan oleh `check-coverage.mjs`), sehingga tema HC bawaan tidak terpengaruh → T14

Pengecualian kontras yang berlaku (dicetak oleh `npm run check:contrast`):

- `faint` (nomor baris, whitespace, file ignored): 3,2–3,6:1, di bawah 4,5:1 sesuai izin spesifikasi.
- `muted` di atas baris list yang terpilih dan terfokus (`selectionList`): 3,9:1. Ini mengenai teks nonaktif atau teks yang sengaja diredupkan di baris terpilih.
- ANSI bright black di atas seleksi terminal: ≥ 3:1.
- `line` sebagai pemisah: 1,4–1,5:1, tanpa syarat. `divider` di antara bagian jendela sengaja lebih samar lagi.
- Slider scrollbar saat diam: 1,2–1,3:1; saat hover 2,0–2,1:1. Spesifikasi meminta slider `line` transparan; ini di bawah 3:1 untuk komponen non-teks. Naikkan alpha di `scripts/build-theme.mjs` kalau terasa sulit ditemukan.

Kriteria:

- [x] Teks penting terbaca pada ukuran normal → T14 (angka lulus)
- [x] Focus indicator jelas → T14
- [x] Hover, focus, active, selected dan disabled tidak tertukar → T14
- [x] Error, warning dan success tidak hanya lewat warna → T14
- [x] Kontras diperiksa dengan alat
- [x] Mode High Contrast tidak menghilangkan informasi → T14

## 15. Final quality gates

- [x] Semua kelompok prioritas utama diperiksa: otomatis dan manual
- [x] Semua Color ID relevan dari dokumentasi resmi dipetakan: 842 dari 971; 129 sisanya dijelaskan di atas
- [~] Tidak ada warna penting yang hanya mengandalkan default tanpa keputusan: keputusan untuk yang dibiarkan default sudah dicatat, tetapi 59 ID UI baru (`agents*`, `modern*`, dan sejenisnya) dibiarkan karena tidak bisa saya nilai, bukan karena sudah diputuskan warnanya
- [ ] ~~Dark/light konsisten secara semantik~~ tidak berlaku: hanya varian gelap
- [x] Syntax diuji pada beberapa bahasa dan file nyata → T4 (file contoh sudah ada)
- [x] Semantic highlighting diuji dengan language server yang sesuai → T5
- [x] Terminal diuji dengan 16 warna ANSI → T6
- [x] Explorer, Source Control, Search, Debug dan Problems diuji → T2, T7, T8, T9, T10
- [x] Popup, dialog, hover, selection dan focus diuji → T11, T12, T14
- [~] Screenshot dokumentasi dibuat untuk area utama → T15. **Belum ada tangkapan layar asli untuk 0.4.0.** `images/NubiShell_Cover_Four.png` dan `images/prism-typescript.png` adalah render dengan semantic highlighting dan warna pasangan kurung. 22 gambar pratinjau lainnya (20 bahasa di Root, ditambah TypeScript di Phosphor dan Moss) adalah hasil render grammar TextMate dengan warna tema, tanpa semantic highlighting, warna pasangan kurung, maupun workbench yang sebenarnya. `images/NubiBuilds_Cover.png` tetap disimpan karena README versi 0.1.2 yang sudah terbit di Marketplace menautkannya. `images/NubiShell_Cover.png` disimpan dengan alasan yang sama untuk versi 0.2.0 dan 0.3.0; README sekarang memakai `images/NubiShell_Cover_Four.png`
- [x] README menjelaskan tema dan cara mengaktifkannya
- [x] Pengemasan VSIX berhasil: `nubibuilds-dark-0.4.0.vsix` (empat tema dan ikon `images/icon.png`), tanpa flag pengecualian. `package.json` punya `repository` (GitHub) dan lisensi MIT (`LICENSE`, field `license`)
- [x] Extension diuji melalui Extension Development Host → T0
- [x] Batasan UI extension/webview didokumentasikan

Kriteria kelulusan rilis awal:

1. [x] Workbench, Explorer, Editor, Syntax, Terminal dan Accessibility lulus pemeriksaan dasar: otomatis dan manual
2. [x] Tidak ada teks atau kontrol penting yang sulit dibaca: angka lulus, uji manual tanpa temuan
3. [x] Hover, focus, active, selected, error dan warning dikenali
4. [x] Syntax konsisten pada bahasa utama
5. [x] Pengujian dilakukan di Extension Development Host, bukan hanya dari inspeksi JSON
6. [x] Keterbatasan extension/webview dicatat
