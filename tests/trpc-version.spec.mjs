import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("両アプリの tRPC クライアントとサーバーが同じバージョンを使う", () => {
  const versions = ["admin", "user"].flatMap((app) => {
    const { dependencies } = JSON.parse(
      readFileSync(`apps/${app}/package.json`, "utf8"),
    );
    return ["client", "react-query", "server"].map(
      (name) => dependencies[`@trpc/${name}`],
    );
  });
  assert.ok(versions[0]);
  assert.equal(new Set(versions).size, 1);
});
