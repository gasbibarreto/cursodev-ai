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
  title: "Em construção — Reconstruindo o TabNews",
  description:
    "Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem trabalho com tecnologia e precisa consumir conteúdos com valor concreto.",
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
