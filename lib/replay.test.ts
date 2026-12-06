import { test } from "node:test";
import assert from "node:assert/strict";
import { buildFrames, seedOf } from "./replay.ts";
import { fixtures } from "./fixtures.ts";

for (const f of fixtures) {
  test(`replay is deterministic and ends on the full extraction: ${f.id}`, () => {
    const frames = buildFrames(f.extraction, seedOf(f.id));
    assert.deepEqual(frames, buildFrames(f.extraction, seedOf(f.id)));
    assert.deepEqual(frames.at(-1)?.partial, f.extraction);
    assert.deepEqual(frames.map((x) => x.done), frames.map((_, i) => i === frames.length - 1));
    frames.slice(1).forEach((x, i) => assert.ok(x.at > frames[i].at, "times strictly increase"));
    frames.forEach((x) => assert.ok(f.extraction.summary.startsWith(x.partial.summary ?? ""), "summary streams as prefixes"));
  });
}

test("action items stay within the 5 reserved UI slots", () => {
  for (const f of fixtures) assert.ok(f.extraction.actionItems.length <= 5, f.id);
});
