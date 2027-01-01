"use client";

import { closeAuthModal, handleAuthSubmit } from "@/lib/game/ui";

export default function AuthModal() {
  return (
    <div className="modal-backdrop" id="authModal" onClick={closeAuthModal}>
    <div className="auto-modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "410px" }}>
        <div className="auto-modal-header">
            <h3 id="authModalTitle">Login</h3>
            <button className="anchored-modal-close" onClick={closeAuthModal}>✕</button>
        </div>
        <form onSubmit={handleAuthSubmit} className="auto-modal-body">
            <div className="field-group">
                <div className="field-label-row"><span>Email or Username</span></div>
                <input type="text" className="field-input" id="authIdentifier" placeholder="Enter email or username" required />
            </div>
            <div className="field-group">
                <div className="field-label-row"><span>Password</span></div>
                <input type="password" className="field-input" id="authPassword" placeholder="Enter password" required />
            </div>
            <div className="modal-footer-btns">
                <button type="button" className="btn-secondary" onClick={closeAuthModal}>Cancel</button>
                <button type="submit" className="btn-primary-blue" id="authSubmitBtn">Login</button>
            </div>
        </form>
    </div>
</div>
  );
}
