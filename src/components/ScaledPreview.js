"use client";

import { useEffect, useRef, useState } from "react";
import { RECEIPT_WIDTH } from "./Receipt";

// Receipt fixed 1050px width ka hai — yeh component usko screen ke hisaab se chhota kar ke dikhata hai
export default function ScaledPreview({ children }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!outer.current || !inner.current) return;
      const s = Math.min(1, outer.current.clientWidth / RECEIPT_WIDTH);
      setScale(s);
      setHeight(inner.current.offsetHeight * s);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(outer.current);
    ro.observe(inner.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className="w-full overflow-hidden" style={{ height }}>
      <div
        ref={inner}
        style={{ width: RECEIPT_WIDTH, transform: `scale(${scale})`, transformOrigin: "top left" }}
        className="shadow-xl"
      >
        {children}
      </div>
    </div>
  );
}
