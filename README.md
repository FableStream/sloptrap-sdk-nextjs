# SlopTrap Next.js SDK (`@sloptrap/nextjs`)

SSR-safe integration of [`@sloptrap/sdk`](https://github.com/FableStream/sloptrap-sdk-javascript) for **Next.js** applications. Defers Web Component registration (`<sloptrap-rules-panel>`) to browser mount/hydration, formats 3-tier `clean` / `creative_ai` / `slop` thumbnail badges, and renders the required visible `"Powered by SlopTrap"` attribution link in the settings footer.

## Quick Start

```tsx
"use client";
import * as React from "react";
import { createNextSlopTrapComponents } from "@sloptrap/nextjs";

const { SlopTrapNextSettings } = createNextSlopTrapComponents(React);
export default function SettingsPage() {
  return <SlopTrapNextSettings site="youtube" verifiedOnly />;
}
```

## Attribution & License

See [LICENSE](LICENSE). When your application has a settings page or is a self-hosted site, keep the visible `"Powered by SlopTrap"` link to `https://sloptrap.github.io/` at the bottom of that settings page or site.
