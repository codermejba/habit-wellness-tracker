import React from "react";
import { Check, Trash2, Pencil } from "lucide-react";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
export default function HabitGrid({
  year,
  month,
  habits,
  wellness,
  onToggle,
  onEdit,
  onDelete,
  onWellness,
}) {
  const days = new Date(year, month, 0).getDate();
  const dayInfo = Array.from({ length: days }, (_, i) => ({
    day: i + 1,
    weekday: weekdays[(new Date(year, month - 1, i + 1).getDay() + 6) % 7],
  }));
  const weeks = dayInfo.map((d, i) => ({ ...d, week: Math.floor(i / 7) + 1 }));
  return (
    <section className="panel grid-panel">
      <div className="panel-title">
        Habit Checklist{" "}
        <span className="muted">
          {days} days · Click a square to mark complete
        </span>
      </div>
      <div className="grid-scroll">
        <table className="habit-table">
          <thead>
            <tr>
              <th className="habit-sticky habit-head" rowSpan="2">
                Habit
              </th>
              {Array.from({ length: 5 }, (_, i) => (
                <th
                  className="week-head"
                  key={i}
                  colSpan={weeks.filter((d) => d.week === i + 1).length || 1}
                >
                  Week {i + 1}
                </th>
              ))}
              <th className="summary-head" rowSpan="2">
                Goal
              </th>
              <th className="summary-head" rowSpan="2">
                Done
              </th>
              <th className="summary-head" rowSpan="2">
                %
              </th>
            </tr>
            <tr>
              {weeks.map((d) => (
                <th className="day-head" key={d.day}>
                  <span>{d.weekday}</span>
                  <b>{d.day}</b>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((h) => {
              const done = Object.values(h.checks).filter(Boolean).length;
              return (
                <tr key={h.id}>
                  <td className="habit-sticky habit-name">
                    <span>{h.name}</span>
                    <div className="row-actions">
                      <button
                        title="Rename / edit goal"
                        onClick={() => onEdit(h)}
                      >
                        <Pencil size={12} />
                      </button>
                      <button
                        title="Delete habit"
                        onClick={() => onDelete(h.id)}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                  {weeks.map((d) => (
                    <td key={d.day} className="check-cell">
                      <button
                        className={`check-box ${
                          h.checks[d.day] ? "checked" : ""
                        }`}
                        aria-label={`${h.name} day ${d.day}`}
                        onClick={() => onToggle(h.id, d.day)}
                      >
                        {h.checks[d.day] && <Check size={12} strokeWidth={3} />}
                      </button>
                    </td>
                  ))}
                  <td className="summary-cell">{h.goal}</td>
                  <td className="summary-cell">{done}</td>
                  <td className="summary-cell percent-cell">
                    {Math.round((done / days) * 100)}%
                  </td>
                </tr>
              );
            })}
            <tr className="wellness-input-row">
              <td className="habit-sticky habit-name">
                Mood <span className="muted small">1–10</span>
              </td>
              {weeks.map((d) => (
                <td key={d.day}>
                  <input
                    aria-label={`Mood day ${d.day}`}
                    className="tiny-input"
                    type="number"
                    min="1"
                    max="10"
                    value={wellness[d.day]?.mood ?? ""}
                    onChange={(e) => onWellness(d.day, "mood", e.target.value)}
                  />
                </td>
              ))}
              <td colSpan="3" className="summary-cell">
                Daily
              </td>
            </tr>
            <tr className="wellness-input-row">
              <td className="habit-sticky habit-name">
                Sleep <span className="muted small">hrs</span>
              </td>
              {weeks.map((d) => (
                <td key={d.day}>
                  <input
                    aria-label={`Sleep day ${d.day}`}
                    className="tiny-input"
                    type="number"
                    min="0"
                    max="12"
                    step=".5"
                    value={wellness[d.day]?.sleep ?? ""}
                    onChange={(e) => onWellness(d.day, "sleep", e.target.value)}
                  />
                </td>
              ))}
              <td colSpan="3" className="summary-cell">
                0–12h
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
