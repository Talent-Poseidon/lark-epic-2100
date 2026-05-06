"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Briefcase, FileText } from "lucide-react";

interface AlertState {
  type: "kamus" | "standar" | "scenario" | null;
  message: string;
}

export default function MasterDataSetupPage() {
  const [alert, setAlert] = useState<AlertState>({ type: null, message: "" });
  const [loading, setLoading] = useState<string | null>(null);

  async function handleSubmitKamus() {
    setLoading("kamus");
    setAlert({ type: null, message: "" });
    try {
      const res = await fetch("/api/kamus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Kamus-${Date.now()}`,
          template: "default-template",
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to submit kamus");
      }
      setAlert({ type: "kamus", message: "Kamus has been submitted successfully" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to submit kamus";
      setAlert({ type: null, message });
    } finally {
      setLoading(null);
    }
  }

  async function handleSubmitStandar() {
    setLoading("standar");
    setAlert({ type: null, message: "" });
    try {
      const res = await fetch("/api/standar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Standar-${Date.now()}`,
          content: "default-standard-content",
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to submit standar");
      }
      setAlert({ type: "standar", message: "Standar has been submitted successfully" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to submit standar";
      setAlert({ type: null, message });
    } finally {
      setLoading(null);
    }
  }

  async function handleSubmitScenario() {
    setLoading("scenario");
    setAlert({ type: null, message: "" });
    try {
      const res = await fetch("/api/scenario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Scenario-${Date.now()}`,
          content: "default-scenario-content",
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to submit scenario");
      }
      setAlert({ type: "scenario", message: "Scenario has been submitted successfully" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to submit scenario";
      setAlert({ type: null, message });
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">Master Data Setup</h2>
        <p className="text-muted-foreground">
          Set up foundational data including Kamus, Standar Jabatan, and Scenario.
        </p>
      </div>
      <Separator />

      {alert.type === "kamus" && (
        <Alert data-testid="kamus-submitted-alert">
          <AlertDescription>{alert.message}</AlertDescription>
        </Alert>
      )}
      {alert.type === "standar" && (
        <Alert data-testid="standar-submitted-alert">
          <AlertDescription>{alert.message}</AlertDescription>
        </Alert>
      )}
      {alert.type === "scenario" && (
        <Alert data-testid="scenario-submitted-alert">
          <AlertDescription>{alert.message}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Kamus
            </CardTitle>
            <CardDescription>
              Submit a Kamus using a predefined template.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              data-testid="submit-kamus-btn"
              onClick={handleSubmitKamus}
              disabled={loading === "kamus"}
              className="w-full"
            >
              {loading === "kamus" ? "Submitting..." : "Submit Kamus by Template"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Standar Jabatan
            </CardTitle>
            <CardDescription>
              Submit job standards for the project.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              data-testid="submit-standar-btn"
              onClick={handleSubmitStandar}
              disabled={loading === "standar"}
              className="w-full"
            >
              {loading === "standar" ? "Submitting..." : "Submit Standar"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Scenario
            </CardTitle>
            <CardDescription>
              Submit scenarios for project preparation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              data-testid="submit-scenario-btn"
              onClick={handleSubmitScenario}
              disabled={loading === "scenario"}
              className="w-full"
            >
              {loading === "scenario" ? "Submitting..." : "Submit Scenario"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
