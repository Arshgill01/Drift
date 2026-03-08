import { ChatPanel } from "@/components/chat-panel";
import { ensureSeedData } from "@/lib/seed";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  await ensureSeedData();
  return <ChatPanel />;
}
