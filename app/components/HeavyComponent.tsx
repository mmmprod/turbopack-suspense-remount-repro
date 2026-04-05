"use client";

import { useRef, useMemo, useCallback, useEffect, useState, createContext, useContext } from "react";
import { useStoreA, useStoreB, useStoreC } from "../store";

// Simulate a locale context that returns a new function each render
// (common pattern in i18n libraries)
const LocaleContext = createContext({ t: (key: string) => key });

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // Intentionally unstable — new function every render (this is the real-world pattern)
  const value = { t: (key: string) => key };
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/**
 * Heavy component with 15+ useSyncExternalStore selectors (via Zustand).
 * This triggers an infinite Suspense remount cycle in Turbopack dev mode.
 */
export function HeavyComponent() {
  const mountId = useRef(Math.random().toString(36).slice(2, 6));
  const localCount = useRef(0);
  localCount.current++;

  // 15+ Zustand selectors across 3 stores (each uses useSyncExternalStore internally)
  const value1 = useStoreA((s) => s.value1);
  const value2 = useStoreA((s) => s.value2);
  const value3 = useStoreA((s) => s.value3);
  const value4 = useStoreA((s) => s.value4);
  const value5 = useStoreA((s) => s.value5);
  const setValue1 = useStoreA((s) => s.setValue1);

  const items = useStoreB((s) => s.items);
  const count = useStoreB((s) => s.count);
  const flag = useStoreB((s) => s.flag);
  const label = useStoreB((s) => s.label);
  const score = useStoreB((s) => s.score);

  const config = useStoreC((s) => s.config);
  const status = useStoreC((s) => s.status);
  const enabled = useStoreC((s) => s.enabled);
  const mode = useStoreC((s) => s.mode);
  const level = useStoreC((s) => s.level);

  // Context consumer
  const { t } = useContext(LocaleContext);

  // Multiple useMemo computations
  const derived1 = useMemo(() => `${value1}-${value2}`, [value1, value2]);
  const derived2 = useMemo(() => items.join(","), [items]);
  const derived3 = useMemo(() => ({ status, mode, level }), [status, mode, level]);
  const derived4 = useMemo(() => Object.keys(config).length, [config]);

  // Multiple useCallback handlers
  const handler1 = useCallback(() => setValue1("updated"), [setValue1]);
  const handler2 = useCallback(() => console.log(derived1), [derived1]);
  const handler3 = useCallback(() => console.log(derived2), [derived2]);

  // useEffect hooks
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Simulate side effect
    if (mounted && status === "idle") {
      console.log("Component mounted with status:", status);
    }
  }, [mounted, status]);

  console.log(`[HeavyComponent] render mount=${mountId.current} local=#${localCount.current}`);

  return (
    <div style={{ padding: 20, border: "2px solid green" }}>
      <h2>Heavy Component (15+ Zustand selectors)</h2>
      <p>Mount ID: {mountId.current}</p>
      <p>Local render: #{localCount.current}</p>
      <p>Values: {derived1} | {derived2} | {JSON.stringify(derived3)} | {derived4}</p>
      <p>Flags: {String(value3)} | {String(flag)} | {String(enabled)}</p>
      <p>Label: {label} | Score: {score} | Level: {level}</p>
      <p>Translation: {t("test.key")}</p>
      <button onClick={handler1}>Update</button>
      <button onClick={handler2}>Log 1</button>
      <button onClick={handler3}>Log 2</button>
    </div>
  );
}
