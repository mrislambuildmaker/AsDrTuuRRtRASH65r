import type { Metadata } from "next";
import HomeScreen from "@/components/home/HomeScreen";

export const metadata: Metadata = { title: "Aviator — Home" };

export default function MobileHomePage() {
  return <HomeScreen />;
}
