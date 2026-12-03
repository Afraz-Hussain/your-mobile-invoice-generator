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

export const RECEIPT_WIDTH = 1050;

const GOLD = "#b98b2f";
const GOLD_GRAD = "linear-gradient(180deg, #e8c873 0%, #c49b3d 45%, #8f6622 100%)";

const paperStyle = {
  width: RECEIPT_WIDTH,
  backgroundColor: "#f6f1e4",
  backgroundImage:
    "radial-gradient(rgba(140,110,50,0.07) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
  backgroundSize: "4px 4px, 7px 7px",
  backgroundPosition: "0 0, 2px 3px",
};

function IconBox({ children, filled = false }) {
  return (
    <div
      className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-[10px] border-2 text-[24px]"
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
      <span className="text-[19px] uppercase tracking-[0.14em]" style={{ color: GOLD }}>
        {label}
      </span>
      <span className="text-[19px]" style={{ color: GOLD }}>
        :
      </span>
      <span
        className={`min-h-[30px] text-[25px] uppercase leading-tight text-[#141414] ${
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
      className="relative px-9 pb-8 pt-9 font-condensed text-[#141414]"
      style={paperStyle}
    >
      {/* ───────── HEADER ───────── */}
      <div className="flex items-stretch">
        {/* Logo */}
        <div className="flex w-[260px] flex-col items-center justify-center">
          <div className="font-logo text-[118px] font-black leading-[0.82] tracking-[-0.07em]">
            <span>{SHOP.logoLeft}</span>
            <span
              style={{
                background: GOLD_GRAD,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {SHOP.logoRight}
            </span>
          </div>
          <div className="mt-3 text-center font-logo text-[50px] font-extrabold leading-[1.02]">
            {SHOP.nameLines.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        </div>

        <div className="mx-8 my-1 w-[3px]" style={{ background: GOLD }} />

        {/* Contacts */}
        <div className="flex flex-1 flex-col justify-center">
          <div className="flex items-center gap-4 pb-3">
            <IconBox>
              <FaPhone />
            </IconBox>
            <span className="text-[28px] tracking-wide">{SHOP.phone}</span>
          </div>
          <GoldLine className="ml-16" />
          <div className="flex items-center gap-4 py-3">
            <IconBox>
              <FaLocationDot />
            </IconBox>
            <div className="text-[26px] leading-[1.2] tracking-wide">
              {SHOP.addressLines.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </div>
          </div>
          <GoldLine className="ml-16" />
          <div className="flex items-center gap-2 pt-3">
            <IconBox>
              <FaInstagram />
            </IconBox>
            <IconBox>
              <FaTiktok />
            </IconBox>
            <IconBox filled>
              <FaFacebookF />
            </IconBox>
            <span className="ml-2 text-[27px] tracking-wide">{SHOP.socialHandle}</span>
          </div>
        </div>

        <div className="mx-8 my-1 w-[3px]" style={{ background: GOLD }} />

        {/* QR card */}
        <div
          className="w-[230px] self-center overflow-hidden rounded-[14px] border-2"
          style={{ borderColor: GOLD }}
        >
          <div className="relative h-[74px]" style={{ background: GOLD_GRAD }}>
            <div className="absolute left-1/2 top-3 grid h-[38px] w-[38px] -translate-x-1/2 place-items-center rounded-full border-2 border-white bg-[#25D366] text-[22px] text-white">
              <FaWhatsapp />
            </div>
          </div>
          <div className="relative mx-4 -mt-5 mb-4 rounded-[8px] bg-white px-3 pb-3 pt-3 text-center shadow-[0_1px_4px_rgba(0,0,0,0.15)]">
            <div className="text-[20px] font-bold leading-tight">{SHOP.name}</div>
            <div className="mb-2 text-[14px] text-[#333]">{SHOP.qrCaption}</div>
            <div className="relative inline-block">
              <QRCodeSVG value={SHOP.whatsappGroupLink} size={112} level="H" marginSize={0} />
              <div className="absolute left-1/2 top-1/2 grid h-[24px] w-[24px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[18px] text-[#111]">
                <FaWhatsapp />
              </div>
            </div>
          </div>
        </div>
      </div>

      <GoldLine className="mt-6" />

      {/* ───────── CUSTOMER / META ───────── */}
      <div className="mt-6 flex">
        <div className="grid flex-1 grid-cols-[215px_22px_1fr] content-start items-baseline gap-y-3">
          <InfoRow label="Customer Name" value={invoice.customerName} bold />
          <InfoRow label="Customer Contact" value={invoice.customerContact} />
        </div>
        <div className="mx-8 w-[2px]" style={{ background: GOLD }} />
        <div className="grid w-[270px] grid-cols-[118px_22px_1fr] content-start items-baseline gap-y-3">
          <InfoRow label="Date" value={formatDate(invoice.date)} />
          <InfoRow label="Payment" value={invoice.payment} />
          <InfoRow label="Receipt #" value={number} />
        </div>
      </div>

      {/* ───────── TITLE ───────── */}
      <div className="mb-5 mt-4 flex items-center gap-8">
        <GoldLine className="flex-1" />
        <div className="font-display text-[56px] font-bold leading-none tracking-[0.06em]">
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
                className="border-x-2 py-4 text-[22px] font-normal uppercase tracking-[0.12em]"
              >
                {h}
                {cur && <span className="ml-1 text-[16px]">({SHOP.currency})</span>}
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
                height: single ? 180 : undefined,
                borderTop: idx ? `1.5px solid ${GOLD}` : undefined,
              }}
            >
              <td className="border-x-2 px-5 py-4" style={{ borderColor: GOLD }}>
                <div className="text-[26px] font-bold leading-tight">{it.name || " "}</div>
                <div className="mt-1 text-[22px] leading-[1.35] text-[#1e1e1e]">
                  {it.color && <div>{it.color}</div>}
                  {it.pta && <div>{it.pta}</div>}
                  {it.imei && <div>IMEI: {it.imei}</div>}
                </div>
                {it.warranty && (
                  <div
                    className="mt-1 text-[20px] uppercase tracking-[0.08em]"
                    style={{ color: GOLD }}
                  >
                    {it.warranty}
                  </div>
                )}
              </td>
              <td className="border-x-2 py-4 text-center text-[24px]" style={{ borderColor: GOLD }}>
                {it.qty}
              </td>
              <td className="border-x-2 py-4 text-center text-[24px]" style={{ borderColor: GOLD }}>
                {formatMoney(it.rate)}
              </td>
              <td
                className="border-x-2 py-4 text-center text-[25px] font-bold"
                style={{ borderColor: GOLD }}
              >
                {formatMoney((Number(it.qty) || 0) * (Number(it.rate) || 0))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ───────── TOTALS ───────── */}
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1 pt-4 text-[19px] leading-snug text-[#333]">
          {invoice.note && (
            <>
              <span className="uppercase tracking-[0.12em]" style={{ color: GOLD }}>
                Note:{" "}
              </span>
              {invoice.note}
            </>
          )}
        </div>
        <div className="w-[42%] border-2 border-t-0" style={{ borderColor: GOLD }}>
          {discount > 0 && (
            <>
              <div className="flex justify-between px-5 py-2 text-[21px]">
                <span className="uppercase tracking-[0.12em]" style={{ color: GOLD }}>
                  Subtotal
                </span>
                <span>{formatMoney(subtotal)}</span>
              </div>
              <div className="flex justify-between px-5 py-2 text-[21px]">
                <span className="uppercase tracking-[0.12em]" style={{ color: GOLD }}>
                  Discount
                </span>
                <span>- {formatMoney(discount)}</span>
              </div>
            </>
          )}
          <div className="flex items-center justify-between bg-[#111] px-5 py-3">
            <span className="text-[21px] uppercase tracking-[0.14em]" style={{ color: "#d3ab55" }}>
              Total ({SHOP.currency})
            </span>
            <span className="text-[30px] font-bold" style={{ color: "#e2bf6a" }}>
              {formatMoney(total)}
            </span>
          </div>
        </div>
      </div>

      {/* ───────── FOOTER ───────── */}
      {SHOP.footerNote && (
        <div
          className="mt-7 text-center text-[18px] uppercase tracking-[0.2em]"
          style={{ color: GOLD }}
        >
          {SHOP.footerNote}
        </div>
      )}
      <div className="mt-4 flex items-center gap-2 px-1">
        <GoldLine className="flex-1" h={1.5} />
        <div className="h-[12px] w-[100px]" style={{ background: GOLD_GRAD }} />
        <GoldLine className="flex-1" h={1.5} />
      </div>
    </div>
  );
}
