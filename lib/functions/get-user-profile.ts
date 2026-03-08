import { getUserProfile } from "@/lib/store";
import { traceSpan } from "@/lib/tracing";

export async function getUserProfileFunction(profileId?: string) {
  return traceSpan("function", "get-user-profile", { profileId: profileId ?? "default-profile" }, async () => {
    return getUserProfile(profileId);
  });
}
