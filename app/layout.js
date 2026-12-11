import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata = {
  title: "Quiz de Conhecimentos Gerais, Música e História",
  description:
    "Um quiz leve e instigante para testar seus conhecimentos em Conhecimentos Gerais, Música e História.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} ${fraunces.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
