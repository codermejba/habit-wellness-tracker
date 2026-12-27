import React from "react";
import { WellnessChart } from "./Charts";
export default function WellnessTracker({ data }) {
  const days = Array.from(
    { length: new Date(data.year, data.month, 0).getDate() },
    (_, i) => ({ day: i + 1, ...(data.wellness[i + 1] || {}) })
  );
  return (
    <section className="wellness-section">
      <div className="section-heading">
        <div>
          <h2>Overall Wellness</h2>
          <p>Notice the patterns behind your habits.</p>
        </div>
      </div>
      <WellnessChart data={days} />
    </section>
  );
}
