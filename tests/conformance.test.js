// SPDX-FileCopyrightText: 2026 Sebastien Rousseau <sebastienrousseau@users.noreply.github.com>
// SPDX-License-Identifier: Apache-2.0 OR MIT

"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { describe, it } = require("node:test");
const { pathToFileURL } = require("node:url");

const root = path.resolve(__dirname, "..");
const pkg = require(path.join(root, "package.json"));
const cjsConfig = require(path.join(root, "index.cjs"));

describe("@sebastienrousseau/semantic-release-config · zero-dep conformance", () => {
  it("exports a valid semantic-release configuration object", () => {
    assert.equal(typeof cjsConfig, "object");
    assert.ok(cjsConfig !== null);
    assert.ok(Array.isArray(cjsConfig.branches));
    assert.ok(cjsConfig.branches.length > 0);
    assert.ok(Array.isArray(cjsConfig.plugins));
    assert.ok(cjsConfig.plugins.length > 0);
  });

  it("matches index.js and index.mjs exports", async () => {
    const jsConfig = require(path.join(root, "index.js"));
    const esm = await import(pathToFileURL(path.join(root, "index.mjs")).href);
    assert.deepEqual(jsConfig, cjsConfig);
    assert.deepEqual(esm.default, cjsConfig);
  });

  it("carries zero runtime dependencies and valid manifest fields", () => {
    assert.equal(pkg.dependencies, undefined);
    assert.equal(pkg.peerDependencies, undefined);
    assert.equal(pkg.license, "Apache-2.0 OR MIT");
    assert.ok(typeof pkg.version === "string" && pkg.version.length > 0);
    assert.ok(pkg.exports && pkg.exports["."]);
  });

  it("ships declared exports targets and L3 governance files", () => {
    for (const rel of [
      "index.cjs",
      "index.mjs",
      "index.js",
      "index.d.ts",
      "AGENTS.md",
      "CHANGELOG.md",
      "CODE_OF_CONDUCT.md",
      "CONTRIBUTING.md",
      "DEVELOPMENT.md",
      "GOVERNANCE.md",
      "KEYS.asc",
      "LICENSE",
      "LICENSE-APACHE",
      "LICENSE-MIT",
      "Makefile",
      "README.md",
      "SECURITY.md",
      "SUPPORT.md",
      ".compliance.yml",
    ]) {
      assert.ok(fs.existsSync(path.join(root, rel)), `missing ${rel}`);
    }
  });
});
