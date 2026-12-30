"use client";
import { useEffect, useState } from "react";

export default function Enquiry({ enabled }: { enabled: boolean }) {
  const [state, setState] = useState("ready");
  const [interest, setInterest] = useState("drivers");
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("interest");
    if (id && ["drivers", "fleet", "businesses"].includes(id)) setInterest(id);
  }, []);
  if (!enabled)
    return (
      <div className="notice">
        Waitlist registration opens soon. Please check back here for launch
        updates.
      </div>
    );
  if (state === "sent")
    return (
      <div role="status" className="notice">
        Thank you! We received your interest in Sahel Power.
      </div>
    );
  return (
    <form
      id="enquiry-form"
      onSubmit={async (event) => {
        event.preventDefault();
        const data = Object.fromEntries(new FormData(event.currentTarget));
        setState("sending");
        try {
          const result = await fetch("/api/ploy/form-submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          setState(result.ok ? "sent" : "error");
        } catch {
          setState("error");
        }
      }}
    >
      <label>
        Name
        <input required name="name" autoComplete="name" maxLength={100} />
      </label>
      <label>
        Email
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
        />
      </label>
      <label>
        Interested in
        <select
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          name="interest"
        >
          <option value="drivers">Personal charging</option>
          <option value="fleet">Fleet charging</option>
          <option value="businesses">Property partnership</option>
        </select>
      </label>
      <label>
        Neighbourhood or site details
        <textarea required name="details" maxLength={1000} />
      </label>
      <button className="button" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Join the waitlist"}
      </button>
      {state === "error" && (
        <p role="alert">We couldn’t send your request. Please try again.</p>
      )}
    </form>
  );
}
