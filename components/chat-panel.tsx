"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ChatTurn = {
  role: "user" | "assistant";
  text: string;
  citations?: { label: string; sourceUrl: string }[];
  guardrail?: string;
};

export function ChatPanel() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      role: "assistant",
      text: "Ask about a policy change or your profile impact. Drift provides legal information grounded in official sources."
    }
  ]);

  async function send() {
    if (!message.trim()) return;
    const outbound = message;
    setMessage("");
    setTurns((prev) => [...prev, { role: "user", text: outbound }]);
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: outbound })
    });

    const payload = await response.json();
    setLoading(false);

    setTurns((prev) => [
      ...prev,
      {
        role: "assistant",
        text: payload.answer ?? "Unable to answer right now.",
        citations: payload.citations,
        guardrail: payload.guardrail
      }
    ]);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Chat with Drift</CardTitle>
        <CardDescription>Drift Router routes policy questions to Policy Coach using the canonical KB.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="max-h-[460px] space-y-3 overflow-y-auto rounded-md border p-3">
          {turns.map((turn, index) => (
            <div
              key={`${turn.role}-${index}`}
              className={turn.role === "assistant" ? "rounded-md border bg-muted/50 p-3" : "rounded-md border bg-card p-3"}
            >
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{turn.role}</p>
              <p className="mt-1 text-sm whitespace-pre-wrap">{turn.text}</p>
              {turn.guardrail ? (
                <p className="mt-2 text-xs font-semibold text-red-700">Guardrail Triggered: {turn.guardrail}</p>
              ) : null}
              {turn.citations?.length ? (
                <div className="mt-2 space-y-1 text-xs">
                  {turn.citations.map((citation) => (
                    <a key={citation.sourceUrl} href={citation.sourceUrl} target="_blank" rel="noreferrer" className="block text-primary underline-offset-2 hover:underline">
                      {citation.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="e.g., Does the SF relocation timing change affect me?"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                send();
              }
            }}
          />
          <Button onClick={send} disabled={loading}>{loading ? "Sending..." : "Send"}</Button>
        </div>
      </CardContent>
    </Card>
  );
}
