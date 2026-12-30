import { ArrowUpRight, Asterisk } from "lucide-react";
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

const steps = [
  [
    "Pick a spot",
    "Tell us where you park in Accra and when you need a charge.",
    "M32 57S10 37 10 24a22 22 0 0 1 44 0Q54 37 32 57ZM40 24a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
  ],
  [
    "We drive to you",
    "A technician brings a mobile charger to your parked EV.",
    "M4 44V12h34v32H20m-12 0H4m34-24h10l12 14v10h-5m-12 0h-5M20 45a6 6 0 1 1-12 0 6 6 0 1 1 12 0m35 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 23h16m-16 9h7",
  ],
  [
    "Get back on the road",
    "We connect the charger and let you know when your session is complete.",
    "M37 3 10 37h20l-6 24 30-37H34Z",
  ],
];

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
      <main>
        <section className="hero wrap">
          <div>
            <div className="label">
              <i /> Coming to Accra, Ghana
            </div>
            <h1>
              EV charging,
              <br />
              <span>
                delivered.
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
              We bring the charger to your electric vehicle. At home, at work or
              wherever you park.
            </p>
            <div className="actions">
              <a className="button" href={enabled ? "#contact" : "#partners"}>
                {enabled ? "Join the waitlist" : "Explore services"}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="#how-it-works">How it works ↓</a>
            </div>
          </div>
          <Image
            priority
            unoptimized
            className="van"
            src="/dispatch.svg"
            width={660}
            height={520}
            alt="A Sahel Power charging van driving through Accra"
          />
        </section>
        <section id="how-it-works" className="dark">
          <div className="wrap block">
            <h2>
              How it works <em><Asterisk size="1em" aria-hidden="true" /></em>
            </h2>
            <div className="grid">
              {steps.map(([title, body, path], index) => (
                <article key={title}>
                  <div className="row">
                    <svg
                      width="60"
                      height="60"
                      viewBox="0 0 64 64"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d={path} />
                    </svg>
                    0{index + 1}
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap block" id="partners">
          <h2>Where do you park?</h2>
          {groups.map(([id, name, body]) => (
            <div key={id} id={id} className="group">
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
