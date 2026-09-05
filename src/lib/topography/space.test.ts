import assert from "node:assert/strict";
import test from "node:test";
import { HUMMBL_LLC_MARK, parseMark } from "hummbl-space";

test("app depends on a valid observed team mark from hummbl-space", () => {
  const mark = parseMark(HUMMBL_LLC_MARK);
  assert.equal(mark.id, "team:hummbl-llc");
  assert.equal(mark.provenance.status, "observed");
});
