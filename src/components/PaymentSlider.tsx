// PaymentSlider: one job, show what a project could cost a month. The wall is the whole payback, one brick is one percent.
"use client";

import { useState } from "react";

const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

function monthly(amount: number, rate: number, years: number) {
  const r = rate / 1200;
  const n = years * 12;
  return (amount * r) / (1 - (1 + r) ** -n);
}

export default function PaymentSlider() {
  const [amount, setAmount] = useState(120000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(15);
  const pay = monthly(amount, rate, years);
  const total = pay * years * 12;
  const own = Math.round((amount / total) * 100);

  const sliders = [
    { id: "pay-amount", label: "Project cost", text: dollars(amount), min: 20000, max: 600000, step: 5000, value: amount, set: setAmount },
    { id: "pay-rate", label: "Interest rate", text: `${rate}%`, min: 4, max: 14, step: 0.25, value: rate, set: setRate },
    { id: "pay-years", label: "Years to pay", text: `${years} years`, min: 5, max: 30, step: 1, value: years, set: setYears },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="font-display text-3xl font-bold text-white text-balance md:text-5xl">What could it cost a month?</h2>
        <div className="mt-8 grid gap-6">
          {sliders.map((s) => (
            <div key={s.id}>
              <label htmlFor={s.id} className="flex items-baseline justify-between gap-4 text-lg">
                {s.label} <b className="font-display text-2xl tabular-nums text-accent">{s.text}</b>
              </label>
              <input id={s.id} type="range" min={s.min} max={s.max} step={s.step} value={s.value} onChange={(e) => s.set(Number(e.target.value))} aria-valuetext={s.text} className="h-11 w-full cursor-pointer accent-accent" />
            </div>
          ))}
        </div>
      </div>
      <div>
        <p role="status" className="text-lg">
          <span className="block font-display text-6xl font-bold tabular-nums leading-none text-white md:text-8xl">{dollars(pay)}</span>
          <span className="mt-3 block">a month for {years} years</span>
        </p>
        <div aria-hidden="true" className="mt-8 grid grid-cols-10 gap-1">
          {Array.from({ length: 100 }, (_, i) => {
            const n = (9 - Math.floor(i / 10)) * 10 + (i % 10);
            return <span key={i} className={`h-4 transition-colors duration-300 md:h-5 ${n < own ? "bg-rust" : "bg-accent"} ${Math.floor(i / 10) % 2 ? "translate-x-1.5" : "-translate-x-1.5"}`} />;
          })}
        </div>
        <ul className="mt-5 grid gap-1 sm:grid-cols-2">
          <li className="flex items-center gap-3"><span aria-hidden="true" className="h-4 w-8 bg-rust" /> {dollars(amount)} builds the project</li>
          <li className="flex items-center gap-3"><span aria-hidden="true" className="h-4 w-8 bg-accent" /> {dollars(total - amount)} is interest</li>
        </ul>
        <p className="mt-5 text-white/85">Example math for a fixed-rate loan, not an offer. Your lender sets the real rate, fees and terms.</p>
      </div>
    </div>
  );
}
