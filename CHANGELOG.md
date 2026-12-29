# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Security

- `package-lock.json` moves cross-spawn 7.0.6 to 7.1.1 through an
  `overrides` entry (GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh,
  GHSA-w3gc-668g-rf8f).

### Fixed

- The documentation header no longer shows a second search button that did
  nothing: the site's security policy blocks its inline script. The working
  search button, Ctrl+K and Cmd+K are unchanged.

## [0.0.9] - 2026-11-16

### Changed

- Synchronize version to 0.0.9 across the config family and merge dependency updates.

### Security

- `package-lock.json` moves handlebars to 4.7.10 and undici to 6.29.1 and 7.30.1. Four advisories remain in the npm CLI that `@semantic-release/npm` bundles (brace-expansion, http-cache-semantics, ip-address, undici 6.28.0); every npm 11 release still bundles them, and npm 12 is outside `@semantic-release/npm`'s `^11.6.2` range.
- `.github/security-exceptions.json` records those advisories (15 GHSA
  identifiers across brace-expansion, http-cache-semantics, ip-address,
  postcss-selector-parser and undici, all inside `node_modules/npm/`),
  accepted on 2026-10-27 with review due 2026-11-26 and expiry
  2026-12-26. The Security Analysis workflow moves to the config commit
  that reads the file, so the audit gate passes while each exception
  is current and fails once one expires or stops matching.

## [0.0.7] - 2026-09-10

### Added

- `engines.node` declaring the supported floor. The README and its badge advertised
  a floor that no manifest stated; CI now proves it across Node 20, 22, 24 on
  Linux, macOS and Windows.
- Shared conformance suite via `@sebastienrousseau/config-kit`, replacing the
  per-repository boilerplate. It checks packaging, declared types against runtime
  shapes, dependency resolvability, tarball contents, licence headers, version
  coherence and documentation links.
- `.github/CODEOWNERS`, `.pre-commit-config.yaml`, `docs/packaging.md` and
  `docs/adr/` architecture decision records.
- `sideEffects: false`, so bundlers can drop the package when it is unused.

### Changed

- `index.mjs` now re-exports `index.cjs` instead of duplicating it, which makes the
  two entrypoints identical by construction.
- CI, publish, security and docs workflows are thin callers of reusable workflows in
  `sebastienrousseau/config`, so a gate added once applies to the whole family.
- The release pipeline no longer marks the npm publish step `continue-on-error`; a
  failed publish now fails the job instead of reporting green.

### Fixed

- `index.d.ts` is asserted against the runtime export shape in CI.
- Declared `@semantic-release/changelog` and `@semantic-release/git` as dependencies.
  The plugin pipeline named six plugins and declared none; `semantic-release` bundles
  only four, so a consumer's release run failed on plugin load.
- Corrected the OpenSSF Best Practices badge, which pointed at another project.

## [0.0.5] - 2026-09-07

### Added
- Repository Gold Standard compliance files (`AGENTS.md`, `DEVELOPMENT.md`, `GOVERNANCE.md`, `SUPPORT.md`, `CITATION.cff`, `KEYS.asc`, `Makefile`).
- Architecture documentation in `docs/ARCHITECTURE.md`.
- Dual licensing under Apache-2.0 OR MIT terms.
