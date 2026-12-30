import Image from "next/image";
import { BatteryFull, Signal, Wifi, Check, MapPin } from "lucide-react";
import "./journey.css";

function Location() {
  return (
    <div className="locationArt" aria-hidden="true">
      <svg viewBox="0 0 360 300" fill="none">
        <defs>
          <pattern
            id="blocks"
            width="68"
            height="54"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-23)"
          >
            <rect width="63" height="49" rx="4" fill="#e8e9e4" />
          </pattern>
        </defs>
        <rect width="360" height="300" fill="url(#blocks)" />
        <path
          fill="#d9e7c5"
          d="M0 38L87 1 110 53 0 100ZM260 247l100-42v95H282Z"
        />
        <path
          d="M-10 263L370 102M94 -8l142 320M0 148l370-158"
          stroke="white"
          strokeWidth="17"
        />
        <path
          d="M50 238L188 180L144 80L248 36L279 109"
          stroke="#151713"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M50 238L188 180L144 80L248 36L279 109"
          stroke="#c8ff00"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle
          cx="50"
          cy="238"
          r="12"
          fill="#171916"
          stroke="white"
          strokeWidth="4"
        />
        <circle cx="279" cy="109" r="26" fill="#b6db36" opacity=".4" />
        <path
          d="M279 110Q242 74 242 54a37 37 0 1 1 74 0Q316 74 279 110"
          fill="#141613"
        />
        <circle cx="279" cy="54" r="14" fill="#c8ff00" />
      </svg>
      <strong>
        <MapPin size={17} />
        East Legon
      </strong>
    </div>
  );
}
function Phone() {
  return (
    <div
      className="phoneArea"
      aria-label="Illustrative phone screen showing a completed charge at 80 percent"
      role="img"
    >
      <div className="device" aria-hidden="true">
        <div className="screen">
          <div className="status">
            <b>9:41</b>
            <i />
            <Signal />
            <Wifi />
            <BatteryFull />
          </div>
          <div className="wordmark">
            <Image src="/sahel.svg" width={31} height={25} alt="" />
            SAHEL POWER
          </div>
          <div className="meter">
            <strong>
              80<small>%</small>
            </strong>
          </div>
          <b className="done">
            <Check /> Charge complete
          </b>
          <span>East Legon · Accra</span>
        </div>
      </div>
    </div>
  );
}
export function Journey() {
  return (
    <section id="visit" aria-labelledby="visit-title">
      <div className="wrap">
        <h2 id="visit-title">How a visit works</h2>
        <div className="visitCards">
          <article>
            <div>
              <div className="caption">01 / Booking</div>
              <h3>
                Pick a <em>spot.</em>
              </h3>
            </div>
            <Location />
            <p>
              Tell us where you’re parked and when you need to leave. We’ll
              confirm your time and price before we set off.
            </p>
          </article>
          <article className="portrait">
            <Image
              fill
              unoptimized
              src="/images/technician.webp"
              alt="Sahel technician carrying a charging cable beside a service van"
            />
            <div>
              <div className="caption">02 / Arrival</div>
              <h3>We come to you.</h3>
            </div>
            <p>
              We’ll call when we arrive. Unlock your charging port and our
              technician will connect the cable.
            </p>
          </article>
          <article>
            <div>
              <div className="caption">03 / Charging</div>
              <h3>
                <em>Charge</em> and go.
              </h3>
            </div>
            <Phone />
            <p>
              Get on with your day. We’ll monitor the charge, unplug the cable
              and let you know when your car is ready.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
