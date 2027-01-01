"use client";

import { toggleSoundFromMenu } from "@/lib/game/audio";
import { openAnchoredModal } from "@/lib/game/ui";

export default function HamburgerMenu() {
  return (
    <div className="hamburger-dropdown" id="hamburgerDropdown">
            <button className="dropdown-item" id="menuSoundToggle" onClick={toggleSoundFromMenu}>
                <span className="menu-item-copy"><strong>Sound</strong><small>Game audio effects</small></span>
                <span className="menu-sound-state" id="menuSoundState">ON</span>
            </button>
            <button className="dropdown-item" onClick={(e) => openAnchoredModal("Fairness", e)}><span>Fairness</span><span>›</span></button>
            <button className="dropdown-item" onClick={(e) => openAnchoredModal("Bet Limit", e)}><span>Bet Limit</span><span>›</span></button>
            <button className="dropdown-item" onClick={(e) => openAnchoredModal("How To Play", e)}><span>How To Play</span><span>›</span></button>
            <button className="dropdown-item" onClick={(e) => openAnchoredModal("Terms", e)}><span>Terms</span><span>›</span></button>
        </div>
  );
}
