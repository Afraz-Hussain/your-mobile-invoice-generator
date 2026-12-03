// ─────────────────────────────────────────────
//  Shop details — apni dukaan ki details yahan change karein
// ─────────────────────────────────────────────
export const SHOP = {
  name: "Your Mobile",
  nameLines: ["Your", "Mobile"], // logo ke neeche 2 lines
  logo: "/logo.png", // public/logo.png — apna logo isi naam se replace kar sakte hain

  phone: "0303-8491113",
  addressLines: ["Fazal Trade Center,", "Gulberg 3, Lahore."],
  socialHandle: "@yourmobilepk",

  // QR code isi link se banta hai (WhatsApp Business link)
  whatsappLink: "https://wa.me/message/IYUYHLNX7ZLRL1?src=qr",
  qrCaption: "WhatsApp business account",

  invoicePrefix: "YM", // receipt number: YM-0001, YM-0002 ...
  currency: "PKR",
  footerNote: "Thank you for shopping with Your Mobile",
};

export const PAYMENT_METHODS = ["ONLINE", "CASH", "CARD", "BANK TRANSFER", "INSTALLMENT"];

export const PTA_OPTIONS = ["NON PTA", "PTA APPROVED", "JV", "CPID", ""];

export const DEFAULT_WARRANTY = "LIFETIME UNLOCK WARRANTY";