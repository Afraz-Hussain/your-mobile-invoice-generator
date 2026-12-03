"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useInvoiceStore, useHydrated } from "@/lib/store";
import { SHOP } from "@/lib/shop";
import { formatMoney, formatDate, calcTotals, todayISO } from "@/lib/format";

export default function HomePage() {
  const hydrated = useHydrated();
  if (!hydrated) return <div className="p-10 text-center text-stone-500">Loading…</div>;
  return <InvoiceList />;
}

function InvoiceList() {
  const router = useRouter();
  const invoices = useInvoiceStore((s) => s.invoices);
  const counter = useInvoiceStore((s) => s.counter);
  const deleteInvoice = useInvoiceStore((s) => s.deleteInvoice);
  const duplicateInvoice = useInvoiceStore((s) => s.duplicateInvoice);
  const importData = useInvoiceStore((s) => s.importData);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const fileRef = useRef(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return invoices;
    return invoices.filter((inv) =>
      [
        inv.number,
        inv.customerName,
        inv.customerContact,
        ...inv.items.flatMap((i) => [i.name, i.imei]),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [invoices, q]);

  const totalSales = invoices.reduce((s, i) => s + calcTotals(i).total, 0);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify({ invoices, counter }, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `your-mobile-receipts-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const n = importData(JSON.parse(await file.text()));
      setMsg(`${n} receipts import ho gayi`);
    } catch {
      setMsg("File sahi JSON backup nahi hai");
    }
    setTimeout(() => setMsg(""), 3000);
  };

  const onDelete = (inv) => {
    if (window.confirm(`${inv.number} (${inv.customerName}) delete karni hai?`)) deleteInvoice(inv.id);
  };

  const onDuplicate = (inv) => {
    const copy = duplicateInvoice(inv.id);
    if (copy) router.push(`/editor?id=${copy.id}`);
  };

  const smallBtn = "rounded-md px-2.5 py-1 text-xs font-medium";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <header className="mb-6 flex flex-wrap items-end gap-4">
        <div className="mr-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-700">{SHOP.name}</p>
          <h1 className="text-2xl font-bold text-stone-900">Receipts</h1>
        </div>
        <button
          onClick={() => fileRef.current?.click()}
          className="rounded-lg border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-100"
        >
          Import backup
        </button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={onImport} />
        <button
          onClick={exportJSON}
          disabled={!invoices.length}
          className="rounded-lg border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-100 disabled:opacity-40"
        >
          Export backup
        </button>
        <Link
          href="/editor"
          className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-amber-300 hover:bg-stone-800"
        >
          + New receipt
        </Link>
      </header>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-stone-500">Total receipts</p>
          <p className="text-2xl font-bold text-stone-900">{invoices.length}</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <p className="text-xs uppercase tracking-wide text-stone-500">Total sales</p>
          <p className="text-2xl font-bold text-stone-900">PKR {formatMoney(totalSales)}</p>
        </div>
      </div>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by name, receipt #, phone, IMEI…"
        className="mb-4 w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20"
      />

      {msg && <p className="mb-4 rounded-lg bg-amber-50 px-4 py-2 text-sm text-amber-800">{msg}</p>}

      {invoices.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="mb-4 text-stone-600">Abhi koi receipt nahi bani.</p>
          <Link
            href="/editor"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-amber-300"
          >
            Pehli receipt banayein
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-900 text-xs uppercase tracking-wide text-amber-300">
              <tr>
                <th className="px-4 py-3 font-medium">Receipt #</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Items</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 text-right font-medium">Total</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.id} className="border-t border-stone-100 hover:bg-amber-50/40">
                  <td className="px-4 py-3 font-mono text-xs text-stone-700">{inv.number}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-stone-900">{inv.customerName}</div>
                    {inv.customerContact && (
                      <div className="text-xs text-stone-500">{inv.customerContact}</div>
                    )}
                  </td>
                  <td className="max-w-[260px] truncate px-4 py-3 text-stone-700">
                    {inv.items.map((i) => i.name).filter(Boolean).join(", ")}
                  </td>
                  <td className="px-4 py-3 text-stone-700">{formatDate(inv.date)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-stone-900">
                    {formatMoney(calcTotals(inv).total)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <Link
                      href={`/editor?id=${inv.id}`}
                      className={`${smallBtn} bg-stone-900 text-amber-300`}
                    >
                      Open
                    </Link>{" "}
                    <button
                      onClick={() => onDuplicate(inv)}
                      className={`${smallBtn} border border-stone-300 text-stone-700 hover:bg-stone-100`}
                    >
                      Copy
                    </button>{" "}
                    <button
                      onClick={() => onDelete(inv)}
                      className={`${smallBtn} text-red-600 hover:bg-red-50`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-stone-500">
                    Koi match nahi mila
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 text-xs text-stone-500">
        Data sirf isi browser mein save hota hai. Browser data clear karne se receipts delete ho jayengi,
        is liye waqtan fawaqtan &quot;Export backup&quot; kar ke JSON file sambhal lein.
      </p>
    </div>
  );
}