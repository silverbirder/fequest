import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("管理画面とユーザー画面が共通 UI と同じ next-intl を使う", () => {
  const versions = ["apps/admin", "apps/user", "packages/ui"].map((path) => {
    const pkg = JSON.parse(readFileSync(path + "/package.json", "utf8"));
    return pkg.dependencies["next-intl"];
  });
  assert.ok(versions[0]);
  assert.equal(new Set(versions).size, 1);
});
