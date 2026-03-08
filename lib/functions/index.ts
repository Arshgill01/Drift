import { fetchPolicySource } from "@/lib/functions/fetch-policy-source";
import { formatNotification } from "@/lib/functions/format-notification";
import { getUserProfileFunction } from "@/lib/functions/get-user-profile";

export const functionRegistry = {
  "fetch-policy-source": fetchPolicySource,
  "get-user-profile": getUserProfileFunction,
  "format-notification": formatNotification
} as const;

export type DriftFunctionName = keyof typeof functionRegistry;
