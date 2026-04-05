import { create } from "zustand";

// Create 3 separate stores to simulate a real app with multiple Zustand stores

interface StoreA {
  value1: string;
  value2: number;
  value3: boolean;
  value4: string;
  value5: number;
  setValue1: (v: string) => void;
  setValue2: (v: number) => void;
}

export const useStoreA = create<StoreA>()((set) => ({
  value1: "hello",
  value2: 42,
  value3: true,
  value4: "world",
  value5: 100,
  setValue1: (v) => set({ value1: v }),
  setValue2: (v) => set({ value2: v }),
}));

interface StoreB {
  items: string[];
  count: number;
  flag: boolean;
  label: string;
  score: number;
  setItems: (items: string[]) => void;
}

export const useStoreB = create<StoreB>()((set) => ({
  items: ["a", "b", "c"],
  count: 0,
  flag: false,
  label: "test",
  score: 99,
  setItems: (items) => set({ items }),
}));

interface StoreC {
  config: Record<string, unknown>;
  status: string;
  enabled: boolean;
  mode: string;
  level: number;
  setStatus: (s: string) => void;
}

export const useStoreC = create<StoreC>()((set) => ({
  config: { key: "value" },
  status: "idle",
  enabled: true,
  mode: "default",
  level: 1,
  setStatus: (s) => set({ status: s }),
}));
