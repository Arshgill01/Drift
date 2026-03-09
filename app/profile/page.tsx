import { ProfileForm } from "@/components/profile-form";
import { getUserProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const profile = getUserProfile();
  return <ProfileForm profile={profile} />;
}
