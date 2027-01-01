"use client";

import { setStageSlide } from "@/lib/game/stage";

export default function GameStage() {
  return (
    <div className="game-stage" id="gameStage">
            <div className="stage-hud">
                <span className="stage-chip" id="stageStatusChip">
                    <span className="stage-dot"></span>
                    <span id="stageStatusText">STANDBY</span>
                </span>
                <span className="stage-chip" id="stageRoundChip">ROUND #001</span>
            </div>
            <canvas id="gameCanvas"></canvas>
            <div className="stage-slider" id="stageSlider">
                <button className="stage-slider-btn active" data-slide="0" onClick={() => setStageSlide(0)}>Rays</button>
                <button className="stage-slider-btn" data-slide="1" onClick={() => setStageSlide(1)}>Aurora</button>
                <button className="stage-slider-btn" data-slide="2" onClick={() => setStageSlide(2)}>Glacier</button>
            </div>
            <div className="stage-overlay">
                <div className="status-label" id="statusLabel">NEXT ROUND IN</div>
                <div className="multiplier-display" id="multiplierDisplay">1.00x</div>
                <div className="progress-track" id="progressTrack">
                    <div className="progress-fill" id="progressFill"></div>
                </div>
            </div>
        </div>
  );
}
