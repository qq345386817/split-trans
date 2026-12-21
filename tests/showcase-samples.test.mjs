import test from "node:test";
import assert from "node:assert/strict";
import { showcaseLanguages, showcaseSamples, getShowcaseResult } from "../js/showcase-samples.mjs";
import { exportCSV, validateResult } from "../js/study-core.mjs";

test("all five curated showcase samples cover all twelve languages and pass validation", () => {
  assert.equal(showcaseSamples.length, 5);
  assert.equal(showcaseLanguages.length, 12);

  for (const sample of showcaseSamples) {
    for (const lang of showcaseLanguages) {
      const result = getShowcaseResult(sample.id, lang);
      assert.equal(validateResult(result, {
        text: sample.source,
        sourceLanguage: "en",
        targetLanguage: lang
      }), result);
      assert.ok(result.words.length >= 4, `${sample.id} (${lang}) should have at least 4 contextual segments`);

      const selected = new Set([0, 1]);
      for (const format of ["csv", "anki"]) {
        const csv = exportCSV(result, selected, format);
        assert.ok(csv.includes(result.fullTranslation));
        assert.ok(csv.includes(result.words[0].source));
      }
    }
  }
});

test("phrasal verbs are grouped as multi-word learning units instead of split single words", () => {
  const first = getShowcaseResult("phrasal-take-off", "zh-Hans");
  assert.ok(first.words.some(word => word.source === "take off"));
  assert.ok(first.words.some(word => word.source === "look forward to"));
  const second = getShowcaseResult("phrasal-pick-up", "ja");
  assert.ok(second.words.some(word => word.source === "pick up"));
});
