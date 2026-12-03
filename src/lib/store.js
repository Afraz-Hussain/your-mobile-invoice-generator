"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SHOP, DEFAULT_WARRANTY } from "./shop";
import { todayISO, uid } from "./format";

// Server par localStorage nahi hota — wahan ek khali storage use hota hai
const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const makeNumber = (n) => `${SHOP.invoicePrefix}-${String(n).padStart(4, "0")}`;

export function emptyItem() {
  return {
    key: uid(),
    name: "",
    color: "",
    pta: "NON PTA",
    imei: "",
    warranty: DEFAULT_WARRANTY,
    qty: 1,
    rate: 0,
  };
}

export function emptyInvoice() {
  return {
    id: null,
    number: "",
    customerName: "",
    customerContact: "",
    date: todayISO(),
    payment: "ONLINE",
    items: [emptyItem()],
    discount: 0,
    note: "",
  };
}

/**
 * Saara data browser ke localStorage mein ek array ki shakal mein save hota hai:
 * { invoices: [...], counter: 12 }
 */
export const useInvoiceStore = create(
  persist(
    (set, get) => ({
      invoices: [],
      counter: 0,

      peekNextNumber: () => makeNumber(get().counter + 1),

      getInvoice: (id) => get().invoices.find((i) => i.id === id),

      saveInvoice: (draft) => {
        const now = new Date().toISOString();
        if (draft.id && get().invoices.some((i) => i.id === draft.id)) {
          const updated = { ...draft, updatedAt: now };
          set({ invoices: get().invoices.map((i) => (i.id === draft.id ? updated : i)) });
          return updated;
        }
        const counter = get().counter + 1;
        const created = {
          ...draft,
          id: uid(),
          number: makeNumber(counter),
          createdAt: now,
          updatedAt: now,
        };
        set({ invoices: [created, ...get().invoices], counter });
        return created;
      },

      duplicateInvoice: (id) => {
        const src = get().getInvoice(id);
        if (!src) return null;
        const copy = {
          ...src,
          id: null,
          number: "",
          date: todayISO(),
          items: src.items.map((it) => ({ ...it, key: uid() })),
        };
        return get().saveInvoice(copy);
      },

      deleteInvoice: (id) => set({ invoices: get().invoices.filter((i) => i.id !== id) }),

      // JSON backup import — same id wali entries replace ho jati hain
      importData: (data) => {
        const list = Array.isArray(data) ? data : data?.invoices;
        if (!Array.isArray(list)) throw new Error("Invalid file");
        const valid = list.filter((i) => i && i.id && Array.isArray(i.items));
        const map = new Map(get().invoices.map((i) => [i.id, i]));
        valid.forEach((i) => map.set(i.id, i));
        const merged = [...map.values()].sort((a, b) =>
          (b.createdAt || "").localeCompare(a.createdAt || "")
        );
        const maxNum = merged.reduce((m, i) => {
          const n = parseInt(String(i.number || "").split("-").pop(), 10);
          return Number.isFinite(n) ? Math.max(m, n) : m;
        }, 0);
        set({
          invoices: merged,
          counter: Math.max(get().counter, Number(data?.counter) || 0, maxNum),
        });
        return valid.length;
      },
    }),
    {
      name: "your-mobile-invoices",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.localStorage : noopStorage
      ),
      partialize: (s) => ({ invoices: s.invoices, counter: s.counter }),
    }
  )
);

// Page tab tak render na ho jab tak browser mein data load na ho jaye (hydration error se bachao)
const subscribe = () => () => {};
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
