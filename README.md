# Your Mobile — Receipt Generator

Next.js 16 + Tailwind CSS 4 + Zustand. Isme koi backend ya database nahi hai. Saara data browser ke **localStorage** mein ek array ki shakal mein save hota hai.

## Chalane ka tareeqa

```bash
npm install
npm run dev      # http://localhost:3000
```

## Vercel par deploy

1. Project GitHub par push karein.
2. vercel.com par jayein, **Add New → Project**, repo select karein aur **Deploy** dabayein.
   Koi environment variable nahi chahiye.

Ya CLI se: `npx vercel --prod`

## Apni shop ki details

`src/lib/shop.js` mein phone, address, social handle, **WhatsApp group link** (isi link se QR code banta hai), receipt prefix (`YM-0001`) aur footer text change karein.

## Features

- Live preview ke saath receipt form (multiple items, PTA status, IMEI, warranty, discount, note)
- **Download PNG**: high-quality image jo WhatsApp par bhej sakte hain
- **Print / PDF**: A4 par print ya "Save as PDF"
- Saari receipts ki list: search (naam, phone, IMEI, receipt #), open/edit, copy, delete
- Receipt number khud ba khud lagta hai (YM-0001, YM-0002, ...)
- **Export / Import backup** (JSON file)

## Data kahan save hota hai?

localStorage key: `your-mobile-invoices`

```json
{ "state": { "invoices": [ ... ], "counter": 12 }, "version": 0 }
```

Yeh baatein yaad rakhein:
- Data **sirf usi browser/device** mein hota hai. Doosre computer ya mobile par yeh data nazar nahi aayega.
- Browser history ya data clear karne se receipts **delete** ho jati hain.
- Is liye waqtan fawaqtan **Export backup** karte rahein. Naye device par **Import backup** se saara data wapas aa jata hai.

## Files

```
src/lib/shop.js            ← shop details (yahan edit karein)
src/lib/store.js           ← Zustand store + localStorage
src/lib/format.js          ← number/date formatting
src/components/Receipt.js  ← receipt design
src/components/InvoiceForm.js
src/app/page.js            ← receipts list
src/app/editor/            ← receipt banana/edit karna
```
