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
            placeholder="Alex Morgan"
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
            placeholder="alex@studio.com"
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
            placeholder="+1 310 555 0199"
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
            <option value="Building Materials Supplier RFQ">
              Building Materials Supplier RFQ
            </option>
            <option value="China Building Materials Supplier">
              China Building Materials Supplier
            </option>
            <option value="Building Materials Sourcing">
              Building Materials Sourcing
            </option>
            <option value="Home Renovation package">
              Home Renovation package
            </option>
            <option value="Kitchen Cabinets / Custom Cabinets">
              Kitchen Cabinets / Custom Cabinets
            </option>
            <option value="Windows and Doors">
              Windows and Doors
            </option>
            <option value="EU / US building materials trade">
              EU / US building materials trade
            </option>
            <option value="Villa whole-house custom">
              Villa whole-house custom
            </option>
            <option value="Apartment project materials">
              Apartment project materials
            </option>
            <option value="Hotel / FF&E project materials">
              Hotel / FF&E project materials
            </option>
            <option value="Project materials procurement">
              Project materials procurement
            </option>
            <option value="One-stop China supply chain">
              One-stop China supply chain
            </option>
            <option value="Whole-house building materials program">
              Whole-house building materials program
            </option>
            <option value="China project sourcing partnership">
              China project sourcing partnership
            </option>
            <option value="RH-style greige kitchen">
              Kitchen / island package
            </option>
            <option value="Kitchen countertops / island">
              Kitchen countertops / island
            </option>
            <option value="Limestone fireplace surround">
              Limestone fireplace surround
            </option>
            <option value="Waterfall island">Waterfall island</option>
            <option value="Bath vanities & wet rooms">
              Bath vanities & wet rooms
            </option>
            <option value="Feature wall / fireplace">
              Feature wall / fireplace
            </option>
            <option value="Courtyard patio paving">
              Courtyard patio paving
            </option>
            <option value="Whole-home stone package">
              Whole-home stone package
            </option>
            <option value="Luxury estate / mansion package">
              Luxury estate / mansion package
            </option>
            <option value="Quartzite slab selection">
              Quartzite slab selection
            </option>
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
          <option value="Travertine">Travertine</option>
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
