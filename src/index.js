"use client";
import { ATTRIBUTION_TEXT, ATTRIBUTION_URL, ensureRulesPanelDefined, formatVerdictBadge, renderSettingsSectionHtml } from "./shared.mjs";

export { ATTRIBUTION_TEXT, ATTRIBUTION_URL, ensureRulesPanelDefined, formatVerdictBadge, renderSettingsSectionHtml };

/**
 * App Router & Pages Router SSR-safe client component binder for Next.js.
 * Defers custom element registration until client hydration (`useEffect`) so Server Components never touch `HTMLElement`.
 */
export function createNextSlopTrapComponents(React) {
  function SlopTrapNextSettings({ site = "youtube", verifiedOnly = true, registryUrl }) {
    const [hydrated, setHydrated] = React.useState(false);
    React.useEffect(() => {
      setHydrated(true);
      ensureRulesPanelDefined();
    }, []);
    return React.createElement(
      "section",
      { className: "sloptrap-settings-section" },
      hydrated
        ? React.createElement("sloptrap-rules-panel", {
            site,
            "verified-only": verifiedOnly ? "" : undefined,
            "registry-url": registryUrl,
          })
        : React.createElement("div", { "aria-busy": "true" }, "Loading SlopTrap rules…"),
      React.createElement(
        "footer",
        { className: "sloptrap-attribution" },
        React.createElement("a", { href: ATTRIBUTION_URL, target: "_blank", rel: "noopener" }, ATTRIBUTION_TEXT)
      )
    );
  }

  return { SlopTrapNextSettings };
}
