import {
  FaPhone,
  FaLocationDot,
  FaInstagram,
  FaTiktok,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa6";
import { QRCodeSVG } from "qrcode.react";
import { SHOP } from "@/lib/shop";
import { formatMoney, formatDate, calcTotals } from "@/lib/format";

// Landscape size (A4 landscape ratio 1.414 : 1)
export const RECEIPT_WIDTH = 1050;
export const RECEIPT_MIN_HEIGHT = 742;

const GOLD = "#b98b2f";
const GOLD_GRAD = "linear-gradient(180deg, #e8c873 0%, #c49b3d 45%, #8f6622 100%)";

const paperStyle = {
  width: RECEIPT_WIDTH,
  minHeight: RECEIPT_MIN_HEIGHT,
  backgroundColor: "#f6f1e4",
  backgroundImage:
    "radial-gradient(rgba(140,110,50,0.07) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
  backgroundSize: "4px 4px, 7px 7px",
  backgroundPosition: "0 0, 2px 3px",
};

function IconBox({ children, filled = false }) {
  return (
    <div
      className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[9px] border-2 text-[20px]"
      style={{
        borderColor: GOLD,
        color: filled ? "#fff" : GOLD,
        background: filled ? GOLD_GRAD : "transparent",
      }}
    >
      {children}
    </div>
  );
}

function GoldLine({ className = "", h = 2 }) {
  return <div className={className} style={{ height: h, background: GOLD }} />;
}

function InfoRow({ label, value, bold = false }) {
  return (
    <>
      <span className="text-[17px] uppercase tracking-[0.14em]" style={{ color: GOLD }}>
        {label}
      </span>
      <span className="text-[17px]" style={{ color: GOLD }}>
        :
      </span>
      <span
        className={`min-h-[26px] text-[22px] uppercase leading-tight text-[#141414] ${
          bold ? "font-bold" : ""
        }`}
      >
        {value}
      </span>
    </>
  );
}

export default function Receipt({ invoice, number, ref }) {
  const { subtotal, discount, total } = calcTotals(invoice);
  const items = invoice.items?.length ? invoice.items : [];
  const single = items.length <= 1;

  return (
    <div
      ref={ref}
      className="relative flex flex-col px-9 pb-6 pt-7 font-condensed text-[#141414]"
      style={paperStyle}
    >
      {/* ───────── HEADER ───────── */}
      <div className="flex items-stretch">
        {/* Logo */}
        <div className="flex w-[230px] flex-col items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SHOP.logo} alt={SHOP.name} className="block h-auto w-[175px]" />
          {/* Shop name — "YOUR" chhota gold, "MOBILE" bara */}
          <div className="mt-2 w-[190px] text-center font-display">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] flex-1" style={{ background: GOLD }} />
              <span
                className="text-[16px] font-bold uppercase leading-none tracking-[0.45em]"
                style={{ color: GOLD, marginRight: "-0.45em" }}
              >
                {SHOP.nameLines[0]}
              </span>
              <span className="h-[1.5px] flex-1" style={{ background: GOLD }} />
            </div>
            <div className="mt-1.5 text-[35px] font-bold uppercase leading-none tracking-[0.06em] text-[#141414]">
              {SHOP.nameLines[1]}
            </div>
          </div>
        </div>

        <div className="mx-7 w-[3px]" style={{ background: GOLD }} />

        {/* Contacts */}
        <div className="flex flex-1 flex-col justify-center">
          <div className="flex items-center gap-4 pb-2.5">
            <IconBox>
              <FaPhone />
            </IconBox>
            <span className="text-[25px] tracking-wide">{SHOP.phone}</span>
          </div>
          <GoldLine className="ml-[58px]" />
          <div className="flex items-center gap-4 py-2.5">
            <IconBox>
              <FaLocationDot />
            </IconBox>
            <div className="text-[23px] leading-[1.2] tracking-wide">
              {SHOP.addressLines.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </div>
          </div>
          <GoldLine className="ml-[58px]" />
          <div className="flex items-center gap-2 pt-2.5">
            <IconBox>
              <FaInstagram />
            </IconBox>
            <IconBox>
              <FaTiktok />
            </IconBox>
            <IconBox filled>
              <FaFacebookF />
            </IconBox>
            <span className="ml-2 text-[24px] tracking-wide">{SHOP.socialHandle}</span>
          </div>
        </div>

        <div className="mx-7 w-[3px]" style={{ background: GOLD }} />

        {/* QR card */}
        <div
          className="w-[205px] self-center overflow-hidden rounded-[14px] border-2"
          style={{ borderColor: GOLD }}
        >
          <div className="relative h-[36px]" style={{ background: GOLD_GRAD }}>
            <div className="absolute left-1/2 top-[5px] grid h-[26px] w-[26px] -translate-x-1/2 place-items-center rounded-full border-2 border-white bg-[#25D366] text-[15px] text-white">
              <FaWhatsapp />
            </div>
          </div>
          <div className="relative mx-3.5 -mt-2 mb-2.5 rounded-[8px] bg-white px-3 pb-2 pt-1.5 text-center shadow-[0_1px_4px_rgba(0,0,0,0.15)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SHOP.logo} alt={SHOP.name} className="mx-auto block h-auto w-[62px]" />
            <div className="mb-1 mt-0.5 text-[13px] leading-tight text-[#333]">{SHOP.qrCaption}</div>
            <div className="relative inline-block">
              <QRCodeSVG value={SHOP.whatsappLink} size={90} level="H" marginSize={0} />
              <div className="absolute left-1/2 top-1/2 grid h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[16px] text-[#111]">
                <FaWhatsapp />
              </div>
            </div>
          </div>
        </div>
      </div>

      <GoldLine className="mt-4" />

      {/* ───────── CUSTOMER / META ───────── */}
      <div className="mt-4 flex">
        <div className="grid flex-1 grid-cols-[195px_20px_1fr] content-start items-baseline gap-y-1.5">
          <InfoRow label="Customer Name" value={invoice.customerName} bold />
          <InfoRow label="Customer Contact" value={invoice.customerContact} />
        </div>
        <div className="mx-7 w-[2px]" style={{ background: GOLD }} />
        <div className="grid w-[255px] grid-cols-[110px_20px_1fr] content-start items-baseline gap-y-1.5">
          <InfoRow label="Date" value={formatDate(invoice.date)} />
          <InfoRow label="Payment" value={invoice.payment} />
          <InfoRow label="Receipt #" value={number} />
        </div>
      </div>

      {/* ───────── TITLE ───────── */}
      <div className="mb-3 mt-2 flex items-center gap-8">
        <GoldLine className="flex-1" />
        <div className="font-display text-[42px] font-bold leading-none tracking-[0.06em]">
          RECEIPT
        </div>
        <GoldLine className="flex-1" />
      </div>

      {/* ───────── TABLE ───────── */}
      <table className="w-full border-collapse border-2" style={{ borderColor: GOLD }}>
        <thead>
          <tr className="bg-[#111]">
            {[
              ["Items", "46%"],
              ["Qty", "12%"],
              ["Rate", "20%", true],
              ["Amount", "22%", true],
            ].map(([h, w, cur]) => (
              <th
                key={h}
                style={{ width: w, color: "#d3ab55", borderColor: GOLD }}
                className="border-x-2 py-2 text-[20px] font-normal uppercase tracking-[0.12em]"
              >
                {h}
                {cur && <span className="ml-1 text-[15px]">({SHOP.currency})</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((it, idx) => (
            <tr
              key={it.key || idx}
              className="align-top"
              style={{
                height: single ? 150 : undefined,
                borderTop: idx ? `1.5px solid ${GOLD}` : undefined,
              }}
            >
              <td className="border-x-2 px-5 py-3" style={{ borderColor: GOLD }}>
                <div className="text-[23px] font-bold leading-tight">{it.name || " "}</div>
                <div className="mt-0.5 text-[19px] leading-[1.3] text-[#1e1e1e]">
                  {it.color && <div>{it.color}</div>}
                  {it.pta && <div>{it.pta}</div>}
                  {it.imei && <div>IMEI: {it.imei}</div>}
                </div>
                {it.warranty && (
                  <div
                    className="mt-0.5 text-[17px] uppercase tracking-[0.08em]"
                    style={{ color: GOLD }}
                  >
                    {it.warranty}
                  </div>
                )}
              </td>
              <td className="border-x-2 py-3 text-center text-[22px]" style={{ borderColor: GOLD }}>
                {it.qty}
              </td>
              <td className="border-x-2 py-3 text-center text-[22px]" style={{ borderColor: GOLD }}>
                {formatMoney(it.rate)}
              </td>
              <td
                className="border-x-2 py-3 text-center text-[23px] font-bold"
                style={{ borderColor: GOLD }}
              >
                {formatMoney((Number(it.qty) || 0) * (Number(it.rate) || 0))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ───────── TOTALS + NOTE ───────── */}
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1 pt-3 text-[17px] leading-snug text-[#333]">
          {invoice.note ? (
            <>
              <span className="uppercase tracking-[0.12em]" style={{ color: GOLD }}>
                Note:{" "}
              </span>
              {invoice.note}
            </>
          ) : (
            SHOP.footerNote && (
              <span className="uppercase tracking-[0.18em]" style={{ color: GOLD }}>
                {SHOP.footerNote}
              </span>
            )
          )}
        </div>
        <div className="w-[42%] border-2 border-t-0" style={{ borderColor: GOLD }}>
          {discount > 0 && (
            <>
              <div className="flex justify-between px-5 py-1.5 text-[19px]">
                <span className="uppercase tracking-[0.12em]" style={{ color: GOLD }}>
                  Subtotal
                </span>
                <span>{formatMoney(subtotal)}</span>
              </div>
              <div className="flex justify-between px-5 py-1.5 text-[19px]">
                <span className="uppercase tracking-[0.12em]" style={{ color: GOLD }}>
                  Discount
                </span>
                <span>- {formatMoney(discount)}</span>
              </div>
            </>
          )}
          <div className="flex items-center justify-between bg-[#111] px-5 py-2">
            <span className="text-[19px] uppercase tracking-[0.14em]" style={{ color: "#d3ab55" }}>
              Total ({SHOP.currency})
            </span>
            <span className="text-[26px] font-bold" style={{ color: "#e2bf6a" }}>
              {formatMoney(total)}
            </span>
          </div>
        </div>
      </div>

      {/* ───────── FOOTER (hamesha neeche) ───────── */}
      <div className="mt-auto flex items-center gap-2 px-1 pt-3">
        <GoldLine className="flex-1" h={1.5} />
        <div className="h-[11px] w-[100px]" style={{ background: GOLD_GRAD }} />
        <GoldLine className="flex-1" h={1.5} />
      </div>
    </div>
  );
}