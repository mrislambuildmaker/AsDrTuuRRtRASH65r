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

export default function HomePage() {
  return (
    <>
      <ToastContainer />
      <div className="game-main-card">
        <canvas id="mainGridCanvas" aria-hidden="true"></canvas>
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
      <BottomNav />
      <GameRuntime />
    </>
  );
}
