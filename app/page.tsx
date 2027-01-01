import { Header, BottomNavigation, ToastContainer } from "@/components/layout/Layout";
import { AnchoredModal, AuthModal, AutoBetModal } from "@/components/modals/Modals";
import GameTab from "@/components/game/GameTab";
import { HistoryTab, RanksTab, RewardsTab, ProfileTab } from "@/components/tabs/Tabs";
export default function HomePage() { return <><ToastContainer /><Header /><AnchoredModal /><AuthModal /><AutoBetModal /><main className="app-container"><GameTab /><HistoryTab /><RanksTab /><RewardsTab /><ProfileTab /></main><BottomNavigation /></>; }
