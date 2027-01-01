"use client";

import { closeAnchoredModal } from "@/lib/game/ui";

export default function AnchoredModal() {
  return (
    <div className="anchored-modal" id="anchoredModal" onClick={(e) => e.stopPropagation()}>
    <div className="anchored-modal-header">
        <span id="anchoredModalTitle">Info</span>
        <button className="anchored-modal-close" onClick={closeAnchoredModal}>✕</button>
    </div>
    <div className="anchored-modal-body" id="anchoredModalBody"></div>
</div>
  );
}
