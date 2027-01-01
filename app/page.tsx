import ToastContainer from "@/components/layout/ToastContainer";
import Header from "@/components/layout/Header";
import AnchoredModal from "@/components/modals/AnchoredModal";
import AuthModal from "@/components/modals/AuthModal";
import AutoBetModal from "@/components/modals/AutoBetModal";
import GameTab from "@/components/game/GameTab";
import HistoryTab from "@/components/tabs/HistoryTab";
import RanksTab from "@/components/tabs/RanksTab";
import RewardsTab from "@/components/tabs/RewardsTab";
import ProfileTab from "@/components/tabs/ProfileTab";
import BottomNav from "@/components/layout/BottomNav";
import GameRuntime from "@/components/game/GameRuntime";
import LiquidWavesBackground from "@/components/game/LiquidWavesBackground";

export default function HomePage() {
  return (
    <>
      <ToastContainer />
      <div className="game-main-card">
        <LiquidWavesBackground />
        <Header />
        <AnchoredModal />
        <AuthModal />
        <AutoBetModal />
        <div className="app-container">
          <GameTab />
          <HistoryTab />
          <RanksTab />
          <RewardsTab />
          <ProfileTab />
        </div>
      </div>
      <div className="bet-activity-bar" aria-label="Bet activity sections">
        <div className="bet-activity-item">LIVE BETS</div>
        <div className="bet-activity-item bet-activity-item-middle">MY BETS</div>
        <div className="bet-activity-item">TOP X</div>
      </div>
      <BottomNav />
      <GameRuntime />
    </>
  );
}
