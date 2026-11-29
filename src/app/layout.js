import { Hanken_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap"
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap"
});

export const metadata = {
  title: "PT NAKAN Agriteknologi Nusantara | Solusi IoT Peternakan & Perikanan",
  description:
    "Sistem pemantauan kualitas air kolam lele real-time dan kalung pelacak GPS sapi untuk peternak Indonesia oleh PT NAKAN Agriteknologi Nusantara."
};

export const viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${hankenGrotesk.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
