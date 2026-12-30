"use client";
import { useState } from "react";

export default function Enquiry({
  enabled,
  whatsapp,
}: {
  enabled: boolean;
  whatsapp: string;
}) {
  const [state, setState] = useState("ready");
  const [message, setMessage] = useState("");
  const draft = !enabled && !whatsapp;
  if (state === "sent")
    return (
      <p role="status">
        Request received. We’ll email you to confirm the time and price.
      </p>
    );
  return (
    <form
      onChange={() => {
        setMessage("");
        setState("ready");
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const details = ["Neighbourhood", "EV model", "Preferred day and time"]
          .map((key) => key + ": " + data.get(key))
          .join("\n");
        const text =
          "Hi Sahel Power, I’d like to request an EV charge.\n" + details;
        if (whatsapp) {
          window.location.assign(
            "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text),
          );
          return;
        }
        if (draft) {
          setMessage(text);
          return;
        }
        setState("sending");
        try {
          const result = await fetch("/api/ploy/form-submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: data.get("name"),
              email: data.get("email"),
              interest: "drivers",
              details,
            }),
          });
          setState(result.ok ? "sent" : "error");
        } catch {
          setState("error");
        }
      }}
    >
      <fieldset disabled={state === "sending"}>
        {!whatsapp && enabled && (
          <>
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Email
              <input
                name="email"
                autoComplete="email"
                type="email"
                required
                maxLength={254}
              />
            </label>
          </>
        )}
        <label>
          Neighbourhood
          <input
            required
            name="Neighbourhood"
            placeholder="East Legon"
            maxLength={180}
          />
        </label>
        <label>
          EV model
          <input
            required
            name="EV model"
            placeholder="Tesla Model Y"
            maxLength={120}
          />
        </label>
        <label>
          Preferred day and time
          <input
            required
            name="Preferred day and time"
            placeholder="Friday at 10 am"
            maxLength={120}
          />
        </label>
        {draft && (
          <p>
            Online requests are unavailable. You can prepare a message to send
            separately.
          </p>
        )}
        <button className="button">
          {whatsapp
            ? "Continue to WhatsApp"
            : draft
              ? "Prepare request"
              : state === "sending"
                ? "Sending…"
                : "Send request"}
        </button>
      </fieldset>
      {message && (
        <div role="status">
          <p>Draft only. Nothing has been sent.</p>
          <textarea
            aria-label="Request draft"
            rows={5}
            readOnly
            value={message}
            onFocus={(e) => e.currentTarget.select()}
          />
        </div>
      )}
      {state === "error" && (
        <p role="alert">We couldn’t send your request. Please try again.</p>
      )}
    </form>
  );
}
