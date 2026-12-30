"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { mountVan } from "./van";
export function Studio() {
  const canvas = useRef<HTMLCanvasElement>(null),
    api = useRef<ReturnType<typeof mountVan> | null>(null);
  const [ready, setReady] = useState(false),
    [paused, setPaused] = useState(false);
  useEffect(() => {
    let active = true;
    import("./van")
      .then(({ mountVan }) => {
        if (!active || !canvas.current) return;
        api.current = mountVan(canvas.current);
        setReady(true);
      })
      .catch(() => setReady(false));
    return () => {
      active = false;
      api.current?.dispose();
    };
  }, []);
  return (
    <div className={"studio " + (ready ? "loaded" : "")}>
      <svg
        className="sketch"
        viewBox="0 0 700 520"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      >
        <path
          fill="#c8ff00"
          stroke="none"
          d="M79 286Q87 150 273 78T599 81Q707 164 612 299T298 434Q72 444 79 286"
        />
        <path
          stroke="#191b18"
          opacity=".4"
          d="M91 270l53-7 16-63 33-7 2-34 55-13 8 21 60-10m116-31 13-39 51-11 2 26 26-6 3 41 28-5 8-51 46 6 7 107"
        />
        <path d="M69 318Q4 356 48 395T214 439M88 350l-41 14m65 9-25 13M550 55l22-40m5 47 51-32m-27 49 53-5" />
        <path fill="#171915" d="M148 112l-43 24 27-69-74 86 47-15-17 51Z" />
        <path d="M631 302q3 38 29 44-28 3-30 42-4-40-30-44 28-6 31-42Zm38-32 1 32m-16-17 30 2" />
        <path
          className="trail"
          d="M668 414q-74 96-136 37c-29-47 56-54 25-5q-22 34-126 36l26-14m-26 14 25 11"
        />
      </svg>
      {!ready && (
        <Image
          src="/dispatch.svg"
          alt="Sahel Power charging van"
          fill
          unoptimized
        />
      )}
      <canvas
        ref={canvas}
        aria-label="3D model of a Sahel Power mobile charging van"
      />
      {ready && (
        <div className="controls">
          <button
            aria-label="Rotate van left"
            onClick={() => api.current?.turn(-Math.PI / 2)}
          >
            <ArrowLeft />
          </button>
          <span>Drag to spin</span>
          <button
            aria-label="Rotate van right"
            onClick={() => api.current?.turn(Math.PI / 2)}
          >
            <ArrowRight />
          </button>
          <button
            className="pause"
            aria-label={paused ? "Resume motion" : "Pause motion"}
            onClick={() => {
              api.current?.pause(!paused);
              setPaused(!paused);
            }}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      )}
    </div>
  );
}
const scenes = [
  [
    "Choose a spot",
    "Tell us where you’ll be parked and when you need to leave. We’ll check your vehicle and confirm a time and price before we set off.",
    "audiences-parking",
    "A driver and technician beside a parked EV",
    "74%",
  ],
  [
    "Meet at your car",
    "We’ll call when we arrive. Show us your parking space and unlock the charging port. We’ll take it from there.",
    "step-charge",
    "A driver watches a Sahel technician at the rear charging port",
    "86%",
  ],
  [
    "Get on with your day",
    "Head back to your desk or upstairs to your flat. Our technician will stay with the car, disconnect the cable and let you know when it’s ready.",
    "step-dispatch",
    "A technician fitting the connector to the car",
    "81%",
  ],
];
export function Journey() {
  const [active, setActive] = useState(0);
  const [, , photo, alt, x] = scenes[active];
  return (
    <section className="visit wrap" id="visit">
      <h2>How a visit works</h2>
      <div className="sequence">
        <div className="shot">
          <Image
            key={photo}
            fill
            unoptimized
            style={{ objectPosition: x + " center" }}
            src={"/images/real/sahel-power-" + photo + "-accra.jpg"}
            alt={alt}
          />
          <div className="counter">0{active + 1} / 03</div>
          <div className="arrows">
            <button
              aria-label="Previous step"
              onClick={() => setActive((active + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next step"
              onClick={() => setActive((active + 1) % 3)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="steps">
          {scenes.map(([name, body], i) => (
            <article key={name}>
              <button
                aria-expanded={active === i}
                aria-controls={"step" + i}
                onClick={() => setActive(i)}
              >
                <small>0{i + 1}</small>
                {name}
              </button>
              <p id={"step" + i} hidden={active !== i}>
                {body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
