import type { Metadata } from "next";
import HomeHeader from "@/components/home/HomeHeader";
import HomeHero from "@/components/home/HomeHero";
import HomeSections from "@/components/home/HomeSections";
import HomeFooter from "@/components/home/HomeFooter";
import styles from "@/components/home/home.module.css";

export const metadata: Metadata = { title: "Aviator — Home" };

export default function MobileHomePage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <HomeHero />
        <HomeSections />
      </main>
      <HomeFooter />
    </div>
  );
}
