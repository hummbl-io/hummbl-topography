import assert from "node:assert/strict";
import test from "node:test";
import { HUMMBL_LLC_MARK, OBSERVED_MARKS, parseMark } from "hummbl-space";

test("app depends on a valid observed team mark from hummbl-space", () => {
  const mark = parseMark(HUMMBL_LLC_MARK);
  assert.equal(mark.id, "team:hummbl-llc");
  assert.equal(mark.provenance.status, "observed");
});

test("observed catalog includes the three atlas repos", () => {
  const ids = OBSERVED_MARKS.map((m) => m.id);
  assert.ok(ids.includes("repo:hummbl-space"));
  assert.ok(ids.includes("repo:hummbl-topography"));
  assert.ok(ids.includes("repo:hummbl-topology"));
});
