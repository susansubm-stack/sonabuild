"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "loading" | "success" | "error";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          projectType: data.get("projectType"),
          material: data.get("material"),
          details: data.get("details"),
        }),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to send enquiry");
      }

      setStatus("success");
      setMessage("Thank you. We will reply with slab options and next steps.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Email us directly or try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Your name"
            autoComplete="name"
            className="h-11 bg-mist/80"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Your email"
            autoComplete="email"
            className="h-11 bg-mist/80"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone / WhatsApp</Label>
          <Input
            id="phone"
            name="phone"
            placeholder="Your phone or WhatsApp"
            autoComplete="tel"
            className="h-11 bg-mist/80"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="projectType">Project focus</Label>
          <select
            id="projectType"
            name="projectType"
            required
            defaultValue=""
            className="h-11 rounded-lg border border-input bg-mist/80 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="Kitchen">Kitchen</option>
            <option value="Bathroom">Bathroom</option>
            <option value="Living room">Living room</option>
            <option value="Courtyard">Courtyard</option>
            <option value="Whole house">Whole house</option>
            <option value="Apartment or hotel">Apartment or hotel</option>
          </select>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="material">Preferred material</Label>
        <select
          id="material"
          name="material"
          defaultValue=""
          className="h-11 rounded-lg border border-input bg-mist/80 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">Not sure yet — advise me</option>
          <option value="Limestone — honed">Limestone — honed</option>
          <option value="Travertine">Travertine</option>
          <option value="Marble — soft neutral">Marble — soft neutral</option>
          <option value="Granite">Granite</option>
          <option value="Quartz">Quartz</option>
          <option value="Quartzite — Taj Mahal">Quartzite — Taj Mahal</option>
          <option value="Quartzite — Cristallo">Quartzite — Cristallo</option>
          <option value="Quartzite — Patagonia">Quartzite — Patagonia</option>
          <option value="Quartzite — Super White">Quartzite — Super White</option>
          <option value="Quartzite — other">Quartzite — other / advise me</option>
          <option value="Sintered stone">Sintered stone</option>
        </select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="details">Project notes</Label>
        <Textarea
          id="details"
          name="details"
          required
          rows={5}
          placeholder="Project type, destination, rooms/schedules, materials preference, timeline…"
          className="resize-y bg-mist/80"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={status === "loading"}
          className="h-11 px-6"
        >
          {status === "loading" ? "Sending…" : "Request project proposal"}
        </Button>
        {message ? (
          <p
            className={
              status === "success"
                ? "text-sm text-bronze"
                : "text-sm text-destructive"
            }
            role="status"
          >
            {message}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Typical reply within one business day.
          </p>
        )}
      </div>
    </form>
  );
}
