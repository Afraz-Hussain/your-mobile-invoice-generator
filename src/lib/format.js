export function formatMoney(n) {
  const num = Number(n) || 0;
  return num.toLocaleString("en-US");
}

// "2026-10-10" -> "10/10/26"
export function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y.slice(-2)}`;
}

export function todayISO() {
  const d = new Date();
  const pad = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function calcTotals(invoice) {
  const subtotal = (invoice?.items || []).reduce(
    (sum, it) => sum + (Number(it.qty) || 0) * (Number(it.rate) || 0),
    0
  );
  const discount = Number(invoice?.discount) || 0;
  return { subtotal, discount, total: Math.max(0, subtotal - discount) };
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
