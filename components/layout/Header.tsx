"use client";

import HamburgerMenu from "./HamburgerMenu";
import { toggleHamburgerMenu } from "@/lib/game/ui";

export default function Header() {
  return (
    <header>
    <div className="logo"><span>✈</span> AVIATOR</div>
    <div className="header-right">
        <div className="score-box">PTS: <span id="totalPoints">5000.00</span></div>
        <button className="menu-btn" id="hamburgerBtn" title="Menu" onClick={toggleHamburgerMenu}>☰</button>

        <HamburgerMenu />
    </div>
</header>
  );
}
