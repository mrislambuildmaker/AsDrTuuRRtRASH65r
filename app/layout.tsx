import type { Metadata } from "next";
import "../styles/globals.css";
export const metadata: Metadata = { title: "Aviator Crash Game", description: "Aviator crash game interface." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap" rel="stylesheet" /></head><body>{children}</body></html>; }
