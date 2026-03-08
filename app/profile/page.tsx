import { ProfileForm } from "@/components/profile-form";
import { ensureSeedData } from "@/lib/seed";
import { getUserProfile } from "@/lib/store";

export default async function ProfilePage() {
  await ensureSeedData();
  const profile = getUserProfile();
  return <ProfileForm profile={profile} />;
}
