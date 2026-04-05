"use client";

import { lazy, Suspense } from "react";
import { LocaleProvider } from "./components/HeavyComponent";

// React.lazy() loading — this triggers the infinite remount in Turbopack dev
const HeavyComponent = lazy(() =>
  import("./components/HeavyComponent").then((m) => ({
    default: m.HeavyComponent,
  }))
);

export default function Home() {
  return (
    <LocaleProvider>
      <main style={{ padding: 40 }}>
        <h1>Turbopack Suspense Remount Bug Reproduction</h1>
        <p>
          Open the browser console. If you see <code>[HeavyComponent] render mount=XXXX</code>{" "}
          with a <strong>different mount ID</strong> on each pair, the component is being
          unmounted and remounted infinitely by the Suspense boundary.
        </p>
        <Suspense fallback={<div>Loading heavy component...</div>}>
          <HeavyComponent />
        </Suspense>
      </main>
    </LocaleProvider>
  );
}
