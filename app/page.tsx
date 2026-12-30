import { ChargingOptions, DriverBenefits } from "./charging";
import { Journey } from "./journey";
import { Studio } from "./studio";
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

const questions = [
  [
    "Can I book a visit today?",
    "We’re preparing to launch in Accra. Booking isn’t open yet. We’ll publish the first neighbourhoods and prices here before taking requests.",
  ],
  [
    "What if I live in a flat?",
    "You won’t need a wall charger. You’ll need a parking space the van can reach and permission for the technician to enter. Share any gate or height restrictions when you book.",
  ],
  [
    "Will you be able to charge my car?",
    "We’ll check your EV model and charging port before confirming a visit. If you’re unsure which connector you use, a photo of the port will help.",
  ],
  [
    "How long will it take?",
    "It depends on your car, your battery level and how much charge you want. We’ll give you a time estimate before you confirm.",
  ],
];
export default function Home() {
  const enabled = Boolean(process.env.ENQUIRY_WEBHOOK_URL);
  return (
    <main id="home">
      <section className="cover">
        <Image
          priority
          fill
          unoptimized
          src="/images/accra-charge.webp"
          alt="A technician connects a white EV"
        />
        <header className="wrap">
          <Brand />
          <nav>
            <a href="#visit">How it works</a>
            <a href="#charging">Charging options</a>
            <a href="#van">Our van</a>
            <a href="#faq">FAQs</a>
          </nav>
          <a className="launch" href={enabled ? "#contact" : "#faq"}>
            {enabled ? "Join the waitlist" : "Launch details"}{" "}
            <ArrowUpRight size={18} />
          </a>
        </header>
        <div className="intro wrap">
          <div className="city">Accra, Ghana</div>
          <h1>
            Skip the
            <br />
            charging
            <br />
            station.
          </h1>
          <p>
            Mobile EV charging at your home or office, coming soon to Accra.
          </p>
          <a className="cta" href={enabled ? "#contact" : "#visit"}>
            {enabled ? "Join the waitlist" : "See how it works"}{" "}
            <ArrowUpRight />
          </a>
        </div>
      </section>
      <Journey />
      <ChargingOptions />
      <section id="van">
        <div className="wrap split">
          <div>
            <div className="caption">The charging van</div>
            <h2>
              No socket
              <br />
              in the car park?
            </h2>
            <p>
              Our van carries its own battery and charging cable. All we need is
              space to pull up beside your EV.
            </p>
          </div>
          <Studio />
        </div>
      </section>
      <DriverBenefits />
      <section className="wrap split" id="faq">
        <div>
          <div className="caption">Before we launch</div>
          <h2>Driver FAQs</h2>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      {enabled && (
        <section id="contact">
          <div className="wrap split">
            <h2>Where do you park in Accra?</h2>
            <Enquiry enabled={enabled} />
          </div>
        </section>
      )}
      <footer>
        <div className="wrap">
          <Brand />
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
