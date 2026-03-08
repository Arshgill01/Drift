import { ChatPanel } from "@/components/chat-panel";
import { ensureSeedData } from "@/lib/seed";

export default async function ChatPage() {
  await ensureSeedData();
  return <ChatPanel />;
}
