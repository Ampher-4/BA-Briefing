import { afterEach, expect, it } from "vitest";
import { isMessage, MessageError, resolveLocale, setLocale, t } from "../src/i18n";
import appEnglish from "../src/i18n/en.json";
import replayEnglish from "../src/i18n/replay-en.json";
import { modelSpecs } from "../src/replay/models";

afterEach(() => setLocale("zh-CN"));

it("resolves a shared link, a saved choice and browser preferences in that order", () => {
  expect(resolveLocale("zh-CN", "en", ["en-US"])).toBe("zh-CN");
  expect(resolveLocale("invalid", "en", ["zh-Hans"])).toBe("en");
  expect(resolveLocale(null, null, ["fr", "zh-SG", "en"])).toBe("zh-CN");
  expect(resolveLocale(null, null, ["ja"])).toBe("en");
});

it("preserves interpolated user data and formats worker errors in the current language", () => {
  const filename = "地图 $& {1}.zip";
  const error = new MessageError("暂不支持回放格式 {0}", [2]);
  expect(t("已载入 {0}", filename)).toBe("已载入 " + filename);
  expect(error.message).toBe("暂不支持回放格式 2");
  setLocale("en");
  expect(t("已载入 {0}", filename)).toBe("Loaded " + filename);
  expect(error.message).toBe("Replay format 2 is not supported");
});

it("keeps all message arguments and supplies translations for game model descriptions", () => {
  const slots = (text: string) => text.match(/\{\d+\}/g)?.sort() ?? [];
  for (const [source, translation] of Object.entries({ ...replayEnglish, ...appEnglish })) {
    expect(slots(translation), source).toEqual(slots(source));
    expect(translation.trim(), source).not.toBe("");
  }
  for (const { label, cue, parts } of Object.values(modelSpecs)) {
    for (const text of [label, cue, ...parts]) expect(isMessage(text), text).toBe(true);
  }
});
