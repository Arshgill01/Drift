"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { UserProfile } from "@/lib/types";

export function ProfileForm({ profile }: { profile: UserProfile }) {
  const [form, setForm] = useState(profile);
  const [status, setStatus] = useState<string>("");
  const [saving, setSaving] = useState(false);

  async function saveProfile() {
    setSaving(true);
    setStatus("");
    const response = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const payload = await response.json();
    setSaving(false);
    if (!response.ok) {
      setStatus(payload.error ?? "Failed to save profile");
      return;
    }
    setStatus("Profile updated");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Renter Profile</CardTitle>
        <CardDescription>This profile powers “Am I affected?” impact scoring.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthlyRent">Monthly Rent</Label>
          <Input
            id="monthlyRent"
            type="number"
            value={form.monthlyRent}
            onChange={(e) => setForm({ ...form, monthlyRent: Number(e.target.value || 0) })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="incomeLevel">Income Level</Label>
          <Select id="incomeLevel" value={form.incomeLevel} onChange={(e) => setForm({ ...form, incomeLevel: e.target.value as UserProfile["incomeLevel"] })}>
            <option value="low">Low</option>
            <option value="moderate">Moderate</option>
            <option value="high">High</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="leaseType">Lease Type</Label>
          <Select id="leaseType" value={form.leaseType} onChange={(e) => setForm({ ...form, leaseType: e.target.value as UserProfile["leaseType"] })}>
            <option value="month-to-month">Month-to-month</option>
            <option value="fixed-term">Fixed-term</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="buildingAge">Building Age</Label>
          <Select id="buildingAge" value={form.buildingAge} onChange={(e) => setForm({ ...form, buildingAge: e.target.value as UserProfile["buildingAge"] })}>
            <option value="pre-1979">Pre-1979</option>
            <option value="1979-1994">1979-1994</option>
            <option value="1995+">1995+</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="unitCount">Unit Count</Label>
          <Select id="unitCount" value={form.unitCount} onChange={(e) => setForm({ ...form, unitCount: e.target.value as UserProfile["unitCount"] })}>
            <option value="2-4">2-4</option>
            <option value="5-15">5-15</option>
            <option value="16+">16+</option>
          </Select>
        </div>

        <div className="sm:col-span-2 flex items-center gap-3">
          <Button onClick={saveProfile} disabled={saving}>{saving ? "Saving..." : "Save Profile"}</Button>
          <p className="text-sm text-muted-foreground">{status}</p>
        </div>
      </CardContent>
    </Card>
  );
}
