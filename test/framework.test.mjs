import test from "node:test";
import assert from "node:assert/strict";
import * as mod from "../src/index.js";

test("@sloptrap/nextjs SSR safety, attribution footer, and badge formatting", async () => {
  assert.equal(mod.ATTRIBUTION_TEXT, "Powered by SlopTrap");
  assert.equal(mod.ATTRIBUTION_URL, "https://sloptrap.github.io/");
  assert.equal(await mod.ensureRulesPanelDefined(async () => { throw new Error("must not run on server"); }), false);

  const html = mod.renderSettingsSectionHtml({ site: "youtube", verifiedOnly: true });
  assert.match(html, /<sloptrap-rules-panel site="youtube" verified-only><\/sloptrap-rules-panel>/);
  assert.match(html, /<a href="https:\/\/sloptrap\.github\.io\/" target="_blank" rel="noopener">Powered by SlopTrap<\/a>/);

  const creative = mod.formatVerdictBadge({ classification: "creative_ai", channel_tag: "creative-content", action: "allow" });
  assert.equal(creative.tone, "emerald");
  assert.equal(creative.dimThumbnail, false);

  const slop = mod.formatVerdictBadge({ classification: "slop", channel_tag: "slop-news-chyron", action: "block", score: 89 });
  assert.equal(slop.tone, "crimson");
  assert.equal(slop.dimThumbnail, true);
  assert.equal(slop.label, "Slop · News Chyron · 89");

  const MockReactSsr = {
    useState: init => [init, () => {}],
    useEffect: () => {},
    createElement: (tag, props, ...children) => ({ tag, props, children }),
  };
  const { SlopTrapNextSettings } = mod.createNextSlopTrapComponents(MockReactSsr);
  const ssrTree = SlopTrapNextSettings({ site: "youtube" });
  assert.equal(ssrTree.children[0].tag, "div", "SSR renders placeholder before client hydration");
  assert.equal(ssrTree.children[1].children[0].props.href, "https://sloptrap.github.io/");
});
