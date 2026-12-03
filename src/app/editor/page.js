import { Suspense } from "react";
import EditorClient from "./EditorClient";


export const metadata = { title: "Receipt Editor — Your Mobile" };

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-stone-500">Loading…</div>}>
    <EditorClient/>
    </Suspense>
  );
}
