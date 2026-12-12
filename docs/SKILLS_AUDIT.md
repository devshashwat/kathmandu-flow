# Optional upstream skills review

Reviewed public sources as text on December 8, 2026. GitHub commit and tree metadata identify the source snapshots below. Review covered each listed candidate entry point, nearby files and available license and integration metadata. Additional installer or binary review would apply before adopting either. The repository ships its four local instruction-only skills. No third-party skill files, installers, hooks or binaries were added or executed.

## MapLibre

[maplibre/maplibre-agent-skills at 22320c77c8b5bbb2f2655d7ec3b48010c5532737](https://github.com/maplibre/maplibre-agent-skills/tree/22320c77c8b5bbb2f2655d7ec3b48010c5532737) provides an MIT license and a December 7, 2026 latest commit in the reviewed snapshot. Each reviewed skill directory contains only the indicated instruction file. The repository's `postinstall` runs `scripts/setup-hooks.js`, which copies a pre-push hook in a Git checkout. That hook can run `npm ci`. The optional evaluation scripts can call an external grader. PMTiles guidance includes package installation, binary and JAR examples. Examples in source wiring include public tile URLs and fonts guidance includes remote URLs. The project uses official MapLibre documentation, local assets and authored instructions.

| Path under `skills/`         | SHA-256 of `SKILL.md`                                              |
| ---------------------------- | ------------------------------------------------------------------ |
| `maplibre-cartography/`      | `e4a0282cfc761c0fa799d8fdf7ef1c5a32822cd9fc4b2fd58d54d25d69b974c6` |
| `maplibre-tile-sources/`     | `1f8e7e2e39a1224f040ead7d388dc13f99d7cec77760da50fda89d70c8aeca4a` |
| `maplibre-pmtiles-patterns/` | `4abae26bdabc07356112c78136479a2c703d69ae935d474baa5b022b8adf4e2e` |
| `maplibre-fonts-glyphs/`     | `7457bbbbb1e5e747295775c38b34e5a3d4b47a26cb196c833518203d69d03c05` |
| `maplibre-source-wiring/`    | `241999117b5a1fc2bab7b0be7f4bb7bf405657d69ca5831cebe1c29ee0ff5b6f` |

## Vercel

[vercel-labs/agent-skills at 5a37a6329fbad3666c3207392a6a7c0110e92efb](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb) identifies MIT in its README. Latest commit in the snapshot was November 20, 2026. The inspected root package has no lifecycle scripts. React guidance references a collection of rules that includes Next.js-specific server patterns. Web guidance includes a bundled reference and upstream maintainer instructions for downloading its replacement. The project uses its own case-specific design and performance guidance. The separate skills CLI promoted in the README was outside this review, including its telemetry and credential behavior.

| Path                                                 | SHA-256                                                            |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| `skills/react-best-practices/SKILL.md`               | `71ed7794962fa6e803ee83030517b5b93a9f70fbfeb431ec4535c5480a8d8355` |
| `skills/web-design-guidelines/SKILL.md`              | `360b1240acfffa95e76373db9f837a1f28aba8f6d4c361e3d588be0eaefaa070` |
| `skills/web-design-guidelines/references/command.md` | `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` |

## Anthropic

[anthropics/skills at c82f95bc9d46711013adb11f692bcd915f559ce0](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0) carries Apache 2.0 terms in `skills/frontend-design/LICENSE.txt`. Latest commit in the snapshot was December 4, 2026. The candidate directory contains only that license and `SKILL.md` with SHA-256 `d91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3`. The reviewed directory contains no scripts or hooks. It is optional reading and the repository design guide is original.

## OpenAI

[openai/plugins at 981b02c0c44058b595f3b4180002c3ae3c806d40](https://github.com/openai/plugins/tree/981b02c0c44058b595f3b4180002c3ae3c806d40/plugins/build-web-apps) identifies MIT in the Build Web Apps plugin manifest. Latest commit in the snapshot was November 18, 2026. Relevant frontend testing instructions describe using the project's Playwright. Frontend builder instructions include provider-key guidance for AI-generated features and tool-dependent generated imagery. The bundled project has no provider-key or image-generation runtime requirement. Broader plugin integration, credential flows and plugin-level telemetry were outside this text review.

| Path under `plugins/build-web-apps/skills/` | SHA-256                                                            |
| ------------------------------------------- | ------------------------------------------------------------------ |
| `frontend-app-builder/SKILL.md`             | `9273de02827b29534be28fb2b37154c1571ac38b4e20d3ef5482b7e22af67394` |
| `frontend-testing-debugging/SKILL.md`       | `03724620cf7e7de425b607a5492f572d867b1cf5d9c92c74bf50d057d7415e0b` |

## Impeccable

[pbakaus/impeccable at 9196bd73e0dd7c6b949ace432922ed1fbc1236e8](https://github.com/pbakaus/impeccable/tree/9196bd73e0dd7c6b949ace432922ed1fbc1236e8) uses Apache 2.0 with a December 8, 2026 latest commit in the snapshot. Its npm command points to a JavaScript shim that locates a platform engine or downloads one from GitHub Releases, verifies the shipped checksum and executes it. Its Codex hook can invoke the engine from a project skill. The platform engine, remote download chain and any telemetry or credential access there would require a separate review before use. No Impeccable hook is configured.

| Path                                 | SHA-256                                                            |
| ------------------------------------ | ------------------------------------------------------------------ |
| `.agents/skills/impeccable/SKILL.md` | `7c06f7835f0aecb31f5a76e80d33db2703679c44e4a93fdf3af6d180f2b7465a` |
| `.codex/hooks.json`                  | `1953c6b4bfd5261bbc77e636b11ee2cc53f280a7c812e9300bd93a7946b64a55` |
| `cli/bin/cli.js`                     | `caa5a7d48addb1ef939a7e9391264e7e9faa0e214f830a4a16613ecd94530648` |
