import Image from "next/image";
import { Clock3, MapPinned, PlugZap } from "lucide-react";
import "./charging.css";

export function ChargingOptions() {
  return (
    <section
      className="chargingPaper"
      id="charging"
      aria-labelledby="optionsTitle"
    >
      <div className="wrap">
        <h2 id="optionsTitle">Two ways to charge your EV</h2>
        <p className="lead">
          We’re starting in Accra with mobile charging. Here’s how a visit from
          our van compares with a fixed charger.
        </p>
        <div className="options">
          <article>
            <Image
              src="/images/mobile-visit.webp"
              alt="A cable connects the battery inside a mobile charging van to a white EV"
              width={1536}
              height={1024}
              unoptimized
            />
            <h3>Mobile charging</h3>
            <p>
              Our technician brings the battery to your parking space. You can
              charge at home or at work without installing a wall charger.
            </p>
          </article>
          <article>
            <Image
              src="/images/stationary.webp"
              alt="A driver checking her phone beside a fixed charging point"
              width={1536}
              height={1024}
              unoptimized
            />
            <h3>Stationary charging</h3>
            <p>
              A dedicated charger stays in one spot, ready for regular use.
              We’re exploring this for the future. It won’t be part of our Accra
              launch.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
const benefits = [
  {
    Icon: Clock3,
    title: "Plan around your day",
    body: "Have a meeting at nine or a school run at three? Tell us when you need to leave so we can check whether a visit fits.",
  },
  {
    Icon: MapPinned,
    title: "Use your usual parking spot",
    body: "Share your building, gate and bay number. We’ll check that the van can park close enough for the cable to reach.",
  },
  {
    Icon: PlugZap,
    title: "Leave the charging to us",
    body: "Once you unlock the charging port, our technician handles the connection and stays with your car until it’s ready.",
  },
];
export function DriverBenefits() {
  return (
    <section
      className="chargingPaper"
      id="drivers"
      aria-labelledby="driverTitle"
    >
      <div className="wrap driverGrid">
        <div>
          <h2 id="driverTitle">For individual EV drivers</h2>
          {benefits.map(({ Icon, title, body }) => (
            <article key={title}>
              <Icon aria-hidden size={36} strokeWidth={1.8} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <Image
          src="/images/driver.webp"
          alt="A driver checking his phone beside his parked EV in Accra"
          width={1024}
          height={1280}
          unoptimized
        />
      </div>
    </section>
  );
}
