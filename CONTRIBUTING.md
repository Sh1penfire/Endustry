# Contributing to Endustry

Thank you for helping build **Endustry**! All contributions—new blocks, pixel-art sprites, units, balance tweaks, bug fixes, and localization—are welcome.

## How to Contribute (Pull Request Workflow)

1. **Check Issues**: Browse the [Issues](https://github.com/sonip362/Endustry/issues) tab for open tasks (`good first issue` / `help wanted`), or open a new issue to propose an idea first.
2. **Fork & Branch**:
   - Fork `sonip362/Endustry` to your GitHub account.
   - Create a new branch from `main` (e.g., `feature/cyllium-ore` or `fix/pump-rate`).
3. **Make & Test Your Changes**:
   - Test your changes in Mindustry (v7/v8) with zero load errors before opening a PR.
4. **Open a Pull Request**:
   - Open a PR targeting `sonip362/Endustry:main` and fill out the PR checklist.
   - All PRs are reviewed and verified before merging into `main`.

---

## Mod Structure & Naming Rules

- **Filenames**: Always **lowercase and hyphen-separated** (e.g., `cyllium-ore.hjson`, `cyllium-synthesizer.hjson`).
- **Content Paths**:
  - Items: `content/items/<name>.hjson`
  - Liquids: `content/liquids/<name>.hjson`
  - Blocks: `content/blocks/<category>/<name>.hjson` (`distribution`, `environment`, `liquid`, `power`, `production`, `storage`, `turrets`, `units`)
  - Units: `content/units/<name>.hjson`
- **Localization**: Add display names and descriptions to `bundles/bundle.properties` using `block.endustry-<name>.name` / `item.endustry-<name>.name` / `unit.endustry-<name>.name`.

---

## Sprite & Art Guidelines

- **Color Palette**: Load our official LibreSprite/Aseprite palette at [`docs/endustry-palette.gpl`](docs/endustry-palette.gpl) so new sprites match Endustry's dark Erekir-style slate, soft turquoise-green, and Endoflurin violet tones.
- **Tile Sizing**:
  - `1×1` block = `32×32` px
  - `2×2` block = `64×64` px
  - `3×3` block = `96×96` px
- **Environment Tiles (IMPORTANT)**:
  - Ores, floors, and walls **must** be placed in `sprites/blocks/environment/` (not `sprites/`) so Mindustry packs them onto the environment atlas page.
- **Standard Sprites**:
  - Items, liquids, units, and non-environment blocks go in `sprites/`.

---

## Tier 1 (`T1`) Roadmap — Open for Contribution

Looking for something to build? Here are upcoming `T1` additions:
- **Resources**: `Cyllium Ore`, `Cyllium Shard`, `Cyllium Token`, `Neutronium`
- **Power & Crafting**: `Cyllivine Generator`, `Cyllium Synthesizer`, `Netrosphere`
- **Defense & Units**: `Cytrophillion Turret`, `Endermite Producer`, `Endermites`
- **World**: Custom End planet & campaign sectors
