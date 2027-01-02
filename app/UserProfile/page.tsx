import type { Metadata } from "next";
import ProfileScreen from "@/components/profile/ProfileScreen";

export const metadata: Metadata = { title: "Aviator — My Profile" };

export default function UserProfilePage() {
  return <ProfileScreen />;
}
