import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("認証を利用する両アプリと DB が同じ NextAuth を参照する", () => {
  const versions = ["apps/admin", "apps/user", "packages/db"].map((path) => {
    const pkg = JSON.parse(readFileSync(path + "/package.json", "utf8"));
    return pkg.dependencies?.["next-auth"] ?? pkg.peerDependencies["next-auth"];
  });
  assert.ok(versions[0]);
  assert.equal(new Set(versions).size, 1);
});
