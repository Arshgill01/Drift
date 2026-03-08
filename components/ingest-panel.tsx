"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function IngestPanel() {
  const [title, setTitle] = useState("San Francisco Rent Ordinance Relocation Timing");
  const [sourceId, setSourceId] = useState("sf-rent-ordinance");
  const [sourceUrl, setSourceUrl] = useState("https://www.sf.gov/departments/rent-board");
  const [content, setContent] = useState(
    "For no-fault evictions, landlords must provide a relocation payment within 7 days after serving notice."
  );
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function ingest() {
    setLoading(true);
    setStatus("");

    const response = await fetch("/api/ingest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sourceId,
        title,
        jurisdiction: "SF",
        sourceUrl,
        versionTag: `manual-${Date.now()}`,
        publishedAt: new Date().toISOString().slice(0, 10),
        controlledText: content
      })
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus(payload.error ?? "Ingest failed");
      return;
    }

    setStatus(payload.briefing ? `Ingested. Briefing created: ${payload.briefing.id}` : "Ingested baseline snapshot.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Demo Ingest</CardTitle>
        <CardDescription>Push a controlled “new version” to trigger Drift Core diff + impact briefing.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input value={sourceId} onChange={(e) => setSourceId(e.target.value)} placeholder="Source ID" />
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <Input value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} placeholder="Source URL" />
        <Textarea value={content} onChange={(e) => setContent(e.target.value)} />
        <div className="flex items-center gap-3">
          <Button onClick={ingest} disabled={loading}>{loading ? "Ingesting..." : "Run Drift Core"}</Button>
          <p className="text-sm text-muted-foreground">{status}</p>
        </div>
      </CardContent>
    </Card>
  );
}
