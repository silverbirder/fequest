import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

test("Next.js を使うワークスペースが同じ修正版を参照する", () => {
  const versions = ["apps", "packages"]
    .flatMap((root) =>
      readdirSync(root).map((name) => root + "/" + name + "/package.json"),
    )
    .filter(existsSync)
    .map((path) => JSON.parse(readFileSync(path, "utf8")))
    .map((pkg) => pkg.dependencies?.next ?? pkg.devDependencies?.next)
    .filter(Boolean);
  assert.ok(versions.length > 0);
  assert.equal(new Set(versions).size, 1);
  const [major, minor, patch] = versions[0].split(".").map(Number);
  assert.ok(
    major > 16 || (major === 16 && (minor > 4 || (minor === 4 && patch >= 1))),
  );
});
