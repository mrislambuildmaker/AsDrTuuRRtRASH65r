import type { Metadata } from "next";
import RewardsScreen from "@/components/rewards/RewardsScreen";

export const metadata: Metadata = { title: "Aviator — Your Rewards" };

export default function UserRewardPage() {
  return <RewardsScreen />;
}
