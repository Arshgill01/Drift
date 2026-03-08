import type { ChangeBriefing, NotificationPayload } from "@/lib/types";
import { traceSpan } from "@/lib/tracing";

export async function formatNotification(briefing: ChangeBriefing, affected: boolean): Promise<NotificationPayload> {
  return traceSpan("function", "format-notification", { briefingId: briefing.id, affected }, async () => {
    return {
      changeId: briefing.id,
      title: briefing.title,
      urgency: briefing.urgency,
      affected,
      message: affected
        ? `New policy change may affect your rental situation in ${briefing.jurisdiction}.`
        : "New policy update tracked. No immediate profile-specific impact detected.",
      actions: briefing.suggestedActions.slice(0, 3)
    };
  });
}
