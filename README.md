# 📱 Your Mobile — Smart Invoice & Sales Monitoring System

A modern, lightning-fast invoice and receipt platform built for local mobile phone shops.
Generate branded receipts in seconds, track every sale, and keep a searchable history of every device sold (IMEI, PTA status and warranty included), all without a server or database.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)
![Zustand](https://img.shields.io/badge/State-Zustand-orange)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

---

## ✨ Why this project?

Most local mobile shops still write receipts by hand or edit image templates manually. That is slow, error-prone and impossible to search later.
**Your Mobile** turns this into a one-minute digital workflow:

1. Enter the customer and device details
2. Watch the branded receipt update live
3. Download it as an image and send it on WhatsApp, or print it

Every receipt is saved automatically, so the shop owner always has a full sales record.

---

## 🚀 Features

### 🧾 Receipt Generation
- Professional, branded receipt design (logo, contact info, social handles)
- **WhatsApp group QR code** on every receipt to grow the customer community
- Mobile-specific fields: **IMEI**, **PTA / Non-PTA status**, color and warranty
- Multiple items per receipt, with discount and custom notes
- **Live preview** while typing
- Automatic receipt numbering (`YM-0001`, `YM-0002`, …)

### 📤 Export & Sharing
- **One-click PNG download** in high resolution, ready for WhatsApp
- **Print / Save as PDF** on A4

### 📊 Sales Monitoring
- Dashboard with **total receipts** and **total sales (PKR)**
- Full receipt history
- **Instant search** by customer name, phone number, IMEI or receipt number
- Open, edit, duplicate or delete any receipt

### 💾 Data & Backup
- **Zero-backend architecture**: data is persisted in the browser (localStorage)
- **Export / Import JSON backup** to move data between devices or keep it safe
- Works instantly with no sign-up, no server costs and no database setup

### 📱 Responsive
- Works on desktop, tablet and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| State & Persistence | Zustand + `persist` middleware (localStorage) |
| Image Export | html-to-image |
| QR Codes | qrcode.react |
| Icons | react-icons |
| Fonts | Roboto Condensed, Montserrat, Cinzel (via Fontsource) |
| Hosting | Vercel |

---

## ⚙️ Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Afraz-Hussain/your-mobile-invoice-generator.git
cd your-mobile-invoice-generator

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏪 Customize for Your Shop

All shop details live in a single file: **`src/lib/shop.js`**

```js
export const SHOP = {
  name: "Your Mobile",
  phone: "0303-8491113",
  addressLines: ["Fazal Trade Center,", "Gulberg 3, Lahore."],
  socialHandle: "@yourmobilepk",
  whatsappGroupLink: "https://chat.whatsapp.com/...", // used to generate the QR code
  invoicePrefix: "YM",
  footerNote: "Thank you for shopping with Your Mobile",
};
```

Change these values and the receipt design updates everywhere.

---

## ☁️ Deploy on Vercel

1. Push the project to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New → Project**
3. Import the repository and click **Deploy**

No environment variables are required.

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── page.js               # Dashboard: sales overview & receipt history
│   ├── layout.js             # Root layout & fonts
│   ├── globals.css           # Tailwind + print styles
│   └── editor/
│       ├── page.js           # Editor route
│       └── EditorClient.js   # Form + live preview + export actions
├── components/
│   ├── Receipt.js            # Branded receipt template
│   ├── InvoiceForm.js        # Customer, device & pricing form
│   └── ScaledPreview.js      # Responsive live preview
└── lib/
    ├── shop.js               # Shop configuration
    ├── store.js              # Zustand store with localStorage persistence
    └── format.js             # Currency, date & total helpers
```

---

## 🔐 How Data Is Stored

Receipts are stored in the browser under the localStorage key `your-mobile-invoices`:

```json
{
  "state": {
    "invoices": [ /* receipt objects */ ],
    "counter": 12
  },
  "version": 0
}
```

> ⚠️ **Note:** Data stays on the device and browser where it was created. Clearing browser data removes it, so use **Export backup** regularly. Use **Import backup** to restore it on another device.

---

## 🧭 Roadmap

- [ ] 🤖 **AI auto-fill**: paste a WhatsApp message and let AI fill in the receipt
- [ ] 📈 Sales analytics: daily, weekly and monthly charts, plus top-selling models
- [ ] 🔁 Duplicate IMEI detection and alerts
- [ ] ☁️ Cloud sync (Supabase) for multi-device and multi-staff access
- [ ] 🧑‍💼 Staff accounts and roles
- [ ] 📲 Send receipts directly via the WhatsApp API

---

## 👨‍💻 Author

**Afraz Hussain**
Full-stack developer, Next.js · React · Tailwind CSS

---

## 📄 License

This project is available for personal and commercial use by the shop owner. Contact the author for licensing details.
