import { Studio, Journey } from "./studio";
import { ArrowUpRight } from "lucide-react";
export const dynamic = "force-dynamic";
import Image from "next/image";
import Enquiry from "./enquiry";

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Sahel Power home">
      <Image src="/sahel.svg" width={57} height={47} alt="" />
      <span>
        SAHEL<small>POWER</small>
      </span>
    </a>
  );
}

const groups = [
  [
    "drivers",
    "Drivers",
    "Top up at your flat or office while you get on with your day.",
  ],
  [
    "fleet",
    "Fleet operators",
    "Plan charging around shift changes so vehicles can top up at the depot.",
  ],
  [
    "businesses",
    "Property owners",
    "Offer charging to residents and visitors without installing permanent chargers.",
  ],
];

export default function Home() {
  const enabled = Boolean(process.env.ENQUIRY_WEBHOOK_URL);
  return (
    <div id="home">
      <div className="night">
        <header className="wrap">
          <Brand />
          <nav>
            <a href="#how-it-works">How it works</a>
            <a href="#drivers">For drivers</a>
            <a href="#fleet">For fleets</a>
            <a href="#faq">FAQs</a>
          </nav>
          <a className="button" href="#contact">
            {enabled ? "Get in touch" : "Launch info"}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </header>
      </div>
      <main>
        <section className="night">
          <div className="hero wrap">
            <div>
              <div className="label">
                <i /> Coming to Accra, Ghana
              </div>
              <h1>
                You park.
                <br />
                <span>
                  We charge.
                  <svg viewBox="0 0 400 25" aria-hidden="true">
                    <path
                      d="M4 19Q156 -3 396 12Q228 9 89 23"
                      fill="none"
                      stroke="#b0df00"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p>
                Mobile EV charging for Accra. We’ll bring power to your parking
                spot, from a single car to a whole fleet.
              </p>
              <div className="actions">
                <a className="button" href={enabled ? "#contact" : "#partners"}>
                  {enabled ? "Join the waitlist" : "Explore services"}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a href="#how-it-works">How it works ↓</a>
              </div>
            </div>
            <Studio />
          </div>
        </section>
        <Journey />
        <section className="wrap block" id="partners">
          <h2>One car or a whole car park?</h2>
          {groups.map(([id, name, body]) => (
            <div key={id} id={id} className="group">
              <svg className="stamp" viewBox="0 0 100 76" aria-hidden="true">
                <path
                  fill="#c8ff00"
                  d="M8 44Q11 14 58 7T92 48Q74 76 29 68T8 44"
                />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    id === "drivers"
                      ? "M14 51V38L24 34L35 19H62L76 34L86 38V51H76M55 51H36M24 34H76M48 19V34M37 51a10 10 0 1 1-20 0 10 10 0 0 1 20 0M76 51a10 10 0 1 1-20 0 10 10 0 0 1 20 0M78 23l10-9M82 29l12-2"
                      : id === "fleet"
                        ? "M14 49V17H56V49H33M56 26H72L86 41V50H79M61 50H56M65 28V40H84M33 50a9 9 0 1 1-18 0 9 9 0 0 1 18 0M79 50a9 9 0 1 1-18 0 9 9 0 0 1 18 0M4 27H36M7 36H28"
                        : "M11 60H89M20 60V20L56 9V60M56 26H78V60M30 28V34M43 26V32M30 44V50M43 42V48M66 35V40M66 48V53M7 18L15 22M10 9L19 15"
                  }
                />
              </svg>
              <h3>{name}</h3>
              <p>{body}</p>
              {enabled && (
                <a
                  href={"?interest=" + id + "#contact"}
                  aria-label={"Enquire about charging for " + name}
                >
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
        </section>
        <section id="contact">
          <div className="wrap block split">
            <div>
              <h2>{enabled ? "Get on the list." : "Accra first."}</h2>
              <p>
                {enabled
                  ? "Tell us where you’d like us to bring mobile charging."
                  : "Our first routes will serve drivers, workplaces and fleets in Ghana’s capital."}
              </p>
            </div>
            <Enquiry enabled={enabled} />
          </div>
        </section>
        <section className="wrap block split" id="faq">
          <h2>FAQs</h2>
          <div>
            <details>
              <summary>Can I book a charge today?</summary>We’re still preparing
              for launch. Joining the waitlist is an expression of interest and
              doesn’t reserve a charging slot.
            </details>
            <details>
              <summary>Where will you operate?</summary>We’re starting in Accra,
              Ghana. Share your neighbourhood to help us plan our first routes.
            </details>
            <details>
              <summary>How much will a charge cost?</summary>We’ll share pricing
              and compatible vehicle details before bookings open.
            </details>
            <details>
              <summary>Can my business partner with you?</summary>We’re planning
              partnerships with fleet operators and property owners. You’ll be
              able to share details about your site when registration opens.
            </details>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
