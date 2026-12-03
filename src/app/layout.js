import "@fontsource/roboto-condensed/400.css";
import "@fontsource/roboto-condensed/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/cinzel/700.css";
import "./globals.css";

export const metadata = {
  title: "Your Mobile — Receipt Generator",
  description: "Receipt / invoice generator for Your Mobile, Gulberg 3, Lahore",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-100 text-stone-900 antialiased">{children}</body>
    </html>
  );
}
