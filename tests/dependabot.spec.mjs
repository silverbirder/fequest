import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { parse } from "yaml";

const { updates } = parse(
  readFileSync(new URL("../.github/dependabot.yml", import.meta.url), "utf8"),
);

test("Dependabot opens security updates only", () => {
  for (const update of updates) {
    assert.equal(update["open-pull-requests-limit"], 0);
    for (const group of Object.values(update.groups)) {
      assert.equal(group["applies-to"], "security-updates");
    }
  }
});

test("only patch updates are eligible for the security-patches group", () => {
  const npm = updates.find((item) => item["package-ecosystem"] === "npm");
  assert.deepEqual(npm.groups["security-patches"]["update-types"], ["patch"]);
});
