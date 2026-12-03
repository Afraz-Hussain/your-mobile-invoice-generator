"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toPng } from "html-to-image";
import Receipt from "@/components/Receipt";
import ScaledPreview from "@/components/ScaledPreview";
import InvoiceForm from "@/components/InvoiceForm";
import { useInvoiceStore, useHydrated, emptyInvoice } from "@/lib/store";

export default function EditorClient() {
  const hydrated = useHydrated();
  const id = useSearchParams().get("id");
  if (!hydrated) return <div className="p-10 text-center text-stone-500">Loading…</div>;
  // key se component reset hota hai jab id badalti hai
  return <Editor key={id || "new"} id={id} />;
}

function Editor({ id }) {
  const router = useRouter();
  const saveInvoice = useInvoiceStore((s) => s.saveInvoice);
  const peekNextNumber = useInvoiceStore((s) => s.peekNextNumber);
  const existing = useInvoiceStore((s) => (id ? s.invoices.find((i) => i.id === id) : null));

  const [draft, setDraft] = useState(() => existing ?? emptyInvoice());
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);
  const receiptRef = useRef(null);

  const number = draft.number || peekNextNumber();
  const notFound = id && !existing;

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const handleSave = () => {
    if (!draft.customerName.trim()) return flash("Customer name likhein");
    if (!draft.items.some((i) => i.name.trim())) return flash("Kam az kam 1 item likhein");
    const saved = saveInvoice(draft);
    setDraft(saved);
    flash(`Saved — ${saved.number}`);
    if (!id) router.replace(`/editor?id=${saved.id}`);
  };

  const handleDownload = async () => {
    if (!receiptRef.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(receiptRef.current, { pixelRatio: 2, cacheBust: true });
      const a = document.createElement("a");
      const who = (draft.customerName || "customer").trim().replace(/\s+/g, "-");
      a.download = `${number}-${who}.png`;
      a.href = dataUrl;
      a.click();
    } catch (e) {
      console.error(e);
      flash("Image download fail ho gayi");
    } finally {
      setBusy(false);
    }
  };

  if (notFound) {
    return (
      <div className="mx-auto max-w-md p-10 text-center">
        <p className="mb-4 text-stone-600">Yeh receipt is browser mein nahi mili.</p>
        <Link href="/" className="text-amber-700 underline">
          Wapas list par jayein
        </Link>
      </div>
    );
  }

  const btn =
    "rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-50 disabled:cursor-wait";

  return (
    <>
      <div className="print:hidden">
        <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
            <Link href="/" className="text-sm text-stone-600 hover:text-stone-900">
              ← All receipts
            </Link>
            <h1 className="mr-auto text-base font-semibold text-stone-900">
              {existing ? `Edit ${number}` : "New receipt"}
            </h1>
            <button onClick={handleSave} className={`${btn} bg-stone-900 text-amber-300 hover:bg-stone-800`}>
              Save
            </button>
            <button
              onClick={handleDownload}
              disabled={busy}
              className={`${btn} border border-amber-600 text-amber-700 hover:bg-amber-50`}
            >
              {busy ? "Preparing…" : "Download PNG"}
            </button>
            <button
              onClick={() => window.print()}
              className={`${btn} border border-stone-300 text-stone-700 hover:bg-stone-100`}
            >
              Print / PDF
            </button>
            {existing && (
              <Link
                href="/editor"
                className={`${btn} border border-stone-300 text-stone-700 hover:bg-stone-100`}
              >
                + New
              </Link>
            )}
          </div>
        </header>

        <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[400px_1fr]">
          <div className="min-w-0 lg:max-h-[calc(100vh-100px)] lg:overflow-y-auto lg:pr-1">
            <InvoiceForm value={draft} onChange={setDraft} number={number} />
          </div>
          <div className="min-w-0 lg:sticky lg:top-[84px] lg:self-start">
            <p className="mb-2 text-xs uppercase tracking-wide text-stone-500">Live preview</p>
            <ScaledPreview>
              <Receipt ref={receiptRef} invoice={draft} number={number} />
            </ScaledPreview>
          </div>
        </main>
      </div>

      {/* Sirf print ke waqt dikhta hai */}
      <div className="print-area hidden print:block">
        <Receipt invoice={draft} number={number} />
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-stone-900 px-5 py-2.5 text-sm text-amber-200 shadow-lg print:hidden">
          {toast}
        </div>
      )}
    </>
  );
}
