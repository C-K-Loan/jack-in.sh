# Works-with badges: logo sources and terms

Not shipped (excluded by `scripts/sync.mjs`). Official files were collected by helpers into `scratch-moved/cct-logos/official/<tool>/` with a `SOURCE.txt` each; the originals are never edited. Every file below is copied byte for byte and shown **unmodified** (scaled only, aspect kept, no recolor, no filter, no tint), next to the tool name, to say the tool works with jack-in. The list lives in `landing/logos/badges.json` (`"logo": file | null`); `scripts/works.py` rebuilds the strip. No "official", "partner" or "endorsed" wording is used anywhere.

| Badge | File | Source URL / page | Licence | Brand rule (quoted from SOURCE.txt) | Our use |
|---|---|---|---|---|---|
| tmux | `tmux-logomark.svg` | https://raw.githubusercontent.com/tmux/tmux/master/logo/tmux-logomark.svg (https://github.com/tmux/tmux/tree/master/logo) | ISC, "Copyright (c) 2015, Jason Long": permission to use, copy, modify and distribute is granted provided the copyright notice and permission notice appear in all copies | no trademark terms found; recolor allowed | unmodified, with name |
| Antigravity (agy) | `antigravity-symbol-full-color.svg` | https://antigravity.google/assets/brand/logos/ , press page https://antigravity.google/press/ | none stated | "Treat badge use as needing confirmation." Recolor unspecified; Google general rule forbids modification | unmodified full-colour symbol, with name. Open question: confirm badge use |
| opencode | `opencode-logo-dark-square.svg` | https://opencode.ai/brand/files/opencode-logo-dark-square.svg (page https://opencode.ai/brand) | repo MIT (code only) | "Use the light versions on light backgrounds and the dark versions on dark backgrounds." "Do not recolor the logo in new colors." Integrations "can say so. Use a badge or a partner lockup" | dark square mark on our dark chip, unmodified, with name |
| goose | `goose-ui-desktop-icon.svg` | https://raw.githubusercontent.com/block/goose/main/ui/desktop/src/images/icon.svg (https://github.com/aaif-goose/goose) | Apache-2.0 (code); "Goose" is an LF Projects mark | "A logo should not be displayed with color variations, or with other elements superimposed on top of the logo." Compatibility use must be accurate and avoid implying association | unmodified official icon (black goose on white rounded square), with name |
| Qwen | `qwen-code-logo.svg` | https://raw.githubusercontent.com/QwenLM/qwen-code/main/packages/desktop/bootstrap/qwen-code-logo.svg | Apache-2.0 (code; section 6 grants no trademark rights) | none found; recolor and badge use unspecified | unmodified, with name. Unverified terms |
| aider | `aider-logo.svg` | https://raw.githubusercontent.com/Aider-AI/aider/main/aider/website/assets/logo.svg (README logo) | Apache-2.0 (no trademark rights, section 6) | none found | the official wordmark, unmodified; it says "aider" itself so no extra name text. Alt text "aider". The square PNG is a favicon, not a designated logo, so it is not used |
| Crush | `crush-icon-solo.png` | https://github.com/charmbracelet/crush/blob/main/internal/ui/notification/crush-icon-solo.png | FSL-1.1-MIT (code only) | none found | unmodified (512 px original, 55 KB, scaled by CSS), with name |
| Vibe | `mistral_vibe.svg` | https://raw.githubusercontent.com/mistralai/mistral-vibe/main/distribution/zed/icons/mistral_vibe.svg | Apache-2.0 (code) | Mistral brand page: "Do not recolor", "Do not use on a colored background", "Do not use a frame". Official black/white brand files were not obtainable by curl | the repo's black-only mark, unmodified, on a small white tile so it is visible on our dark chip. Open: CKL could download the official black/white files from https://mistral.ai/brand; the white tile may count as a frame |
| pi | `pi-logo-on-dark.svg` | press kit https://elanor.earendil.com/api/logos/files/press-kits/pi-press-kit.zip (https://pi.dev) | MIT (code) | "You may use the names and unmodified supplied logos to accurately identify or discuss Pi." "Do not recolor logos." Policy: "You may say that your software works with ... Pi, as long as the statement is accurate." | the on-dark symbol, unmodified, small, with name. Open: SOURCE.txt notes a "use the word mark rather than the logo" ambiguity; ask brand@earendil.com |
| ssh | inline key glyph | drawn for this site | n/a | not a company mark | our own icon, with name |

## Pending approval: plain text for now

Files are in `landing/logos/pending-approval/`, not linked from any page and not copied into the build. To switch one on, set `"logo"` in `badges.json` to its `pending` path (and remove the exclusion in `scripts/sync.mjs`), then run `python3 scripts/works.py`.

- **Claude Code**: `Claude Code logo - {Slate,Ivory,One-color}.svg` from https://www.anthropic.com/press-kit. Anthropic trademark guidelines: "No alterations of our trademarks (changes to color, font, proportion, or otherwise) are permitted." "You may only use our trademarks as specifically permitted by us and only in materials we approve beforehand." Prior approval required.
- **Codex**: `codex-logo-OAI_Public_Guidelines_041.png` from https://openai.com/brand. It is a 1920x1080 guideline slide, not a standalone logo file, so it would have to be cropped. "You may not alter the OpenAI trademarks in any manner." Separate permission needed for promotional use.
- **Gemini**: `gemini-cli-icon.png` from https://geminicli.com/icon.png. Google: "To use a Google product icon in your work, create a Partner Marketing Hub account"; "Don't ... modify the Google logo in any way." Plain-text reference is allowed.

## Held back as plain text (jackin-site-master, 2026-12-31)

Antigravity (badge use needs confirmation per its own source note) and Vibe (white tile may break Mistral's "no frame / no coloured background" rule) show the name only, whatever the table above says about "our use". The shipped copyright notice for tmux is `logos/NOTICES.txt`.

## Open questions

- pi: logo versus word mark (brand@earendil.com).
- Mistral: official black/white files are blocked for curl; CKL can download them in a browser from https://mistral.ai/brand. Until then Vibe uses the repo's black mark on a white tile.
- Antigravity, Qwen, Crush, aider: no explicit works-with terms found.

## 2026-12-31: CKL ordered every tool and provider to show its official logo
All badges now use a logo (supersedes "pending approval" and "held back" above). Files copied unmodified from the pending folder or the owner's own site; the Codex file is the brand-guideline slide cropped to the lockup.
claude-code-logo.svg (anthropic.com/press-kit), codex-logo.png (openai.com/brand), gemini-cli-icon.png (geminicli.com), openssh-logo.gif (openssh.com), jupyter-logo.svg (github.com/jupyter/design), huggingface-logo.svg (huggingface.co/brand), apple-logo.png (apple.com touch icon), android-logo.svg (developer.android.com), windows-logo.png (learn.microsoft.com favicon), xbox-logo.png (xbox.com favicon), meta-logo.png (meta.com touch icon), sandboxie-logo.png (sandboxie-plus.com favicon).

- linux-tux.png: https://www.kernel.org/theme/images/logos/tux.png . Tux by Larry Ewing (lewing@isc.tamu.edu) and The GIMP; use permitted with that acknowledgement. Shown unmodified.
