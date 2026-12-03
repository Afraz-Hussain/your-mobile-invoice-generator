"use client";

import { PAYMENT_METHODS, PTA_OPTIONS } from "@/lib/shop";
import { emptyItem } from "@/lib/store";
import { formatMoney, calcTotals } from "@/lib/format";

const input =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20";
const label = "mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500";

function Field({ title, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className={label}>{title}</span>
      {children}
    </label>
  );
}

const num = (v) => (v === "" ? "" : Number(v));

export default function InvoiceForm({ value, onChange, number }) {
  const set = (patch) => onChange({ ...value, ...patch });
  const setItem = (key, patch) =>
    set({ items: value.items.map((it) => (it.key === key ? { ...it, ...patch } : it)) });
  const removeItem = (key) => set({ items: value.items.filter((it) => it.key !== key) });
  const { subtotal, total } = calcTotals(value);

  return (
    <div className="space-y-5">
      {/* Customer */}
      <section className="rounded-xl border border-stone-200 bg-white p-4">
        <h3 className="mb-3 text-sm font-semibold text-stone-800">Customer</h3>
        <div className="grid gap-3">
          <Field title="Customer name">
            <input
              className={input}
              value={value.customerName}
              onChange={(e) => set({ customerName: e.target.value })}
              placeholder="Abdul Rehman"
            />
          </Field>
          <Field title="Customer contact">
            <input
              className={input}
              value={value.customerContact}
              onChange={(e) => set({ customerContact: e.target.value })}
              placeholder="03xx-xxxxxxx"
            />
          </Field>
        </div>
      </section>

      {/* Receipt meta */}
      <section className="rounded-xl border border-stone-200 bg-white p-4">
        <h3 className="mb-3 text-sm font-semibold text-stone-800">Receipt</h3>
        <div className="grid grid-cols-2 gap-3">
          <Field title="Date">
            <input
              type="date"
              className={input}
              value={value.date}
              onChange={(e) => set({ date: e.target.value })}
            />
          </Field>
          <Field title="Payment">
            <select
              className={input}
              value={value.payment}
              onChange={(e) => set({ payment: e.target.value })}
            >
              {PAYMENT_METHODS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </Field>
          <Field title="Receipt #" className="col-span-2">
            <input className={`${input} bg-stone-50 text-stone-500`} value={number} readOnly />
          </Field>
        </div>
      </section>

      {/* Items */}
      <section className="rounded-xl border border-stone-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-stone-800">Items</h3>
          <button
            type="button"
            onClick={() => set({ items: [...value.items, emptyItem()] })}
            className="rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-stone-800"
          >
            + Add item
          </button>
        </div>

        <div className="space-y-4">
          {value.items.map((it, i) => (
            <div key={it.key} className="rounded-lg border border-amber-200 bg-amber-50/40 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-700">Item {i + 1}</span>
                {value.items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(it.key)}
                    className="text-xs text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field title="Product" className="col-span-2">
                  <input
                    className={input}
                    value={it.name}
                    onChange={(e) => setItem(it.key, { name: e.target.value })}
                    placeholder="iPHONE 18 PRO MAX 256GB"
                  />
                </Field>
                <Field title="Color">
                  <input
                    className={input}
                    value={it.color}
                    onChange={(e) => setItem(it.key, { color: e.target.value })}
                    placeholder="Black"
                  />
                </Field>
                <Field title="PTA status">
                  <select
                    className={input}
                    value={it.pta}
                    onChange={(e) => setItem(it.key, { pta: e.target.value })}
                  >
                    {PTA_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p || "— none —"}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field title="IMEI" className="col-span-2">
                  <input
                    className={input}
                    value={it.imei}
                    inputMode="numeric"
                    onChange={(e) => setItem(it.key, { imei: e.target.value })}
                    placeholder="350516451019880"
                  />
                </Field>
                <Field title="Warranty" className="col-span-2">
                  <input
                    className={input}
                    value={it.warranty}
                    onChange={(e) => setItem(it.key, { warranty: e.target.value })}
                  />
                </Field>
                <Field title="Qty">
                  <input
                    type="number"
                    min="1"
                    className={input}
                    value={it.qty}
                    onChange={(e) => setItem(it.key, { qty: num(e.target.value) })}
                  />
                </Field>
                <Field title="Rate (PKR)">
                  <input
                    type="number"
                    min="0"
                    className={input}
                    value={it.rate || ""}
                    onChange={(e) => setItem(it.key, { rate: num(e.target.value) })}
                    placeholder="455000"
                  />
                </Field>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Totals */}
      <section className="rounded-xl border border-stone-200 bg-white p-4">
        <div className="grid grid-cols-2 gap-3">
          <Field title="Discount (PKR)">
            <input
              type="number"
              min="0"
              className={input}
              value={value.discount || ""}
              onChange={(e) => set({ discount: num(e.target.value) })}
              placeholder="0"
            />
          </Field>
          <div className="flex flex-col justify-end text-right">
            <span className="text-xs text-stone-500">Subtotal {formatMoney(subtotal)}</span>
            <span className="text-lg font-bold text-stone-900">PKR {formatMoney(total)}</span>
          </div>
          <Field title="Note (optional)" className="col-span-2">
            <textarea
              rows={2}
              className={input}
              value={value.note}
              onChange={(e) => set({ note: e.target.value })}
              placeholder="e.g. Box + charger included"
            />
          </Field>
        </div>
      </section>
    </div>
  );
}
