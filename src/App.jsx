import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  Activity,
  CalendarDays,
} from "lucide-react";
import { ProgressCharts } from "./components/Charts";
import HabitGrid from "./components/HabitGrid";
import WellnessTracker from "./components/WellnessTracker";
import { makeInitialMonth } from "./data";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const keyFor = (y, m) => `${y}-${String(m).padStart(2, "0")}`;
const readMonth = (key) => {
  try {
    return (
      JSON.parse(localStorage.getItem(`habit-tracker-${key}`)) ||
      makeInitialMonth(key)
    );
  } catch {
    return makeInitialMonth(key);
  }
};

export default function App() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const key = keyFor(year, month);
  const [monthData, setMonthData] = useState(() => readMonth(key));
  useEffect(() => {
    setMonthData(readMonth(key));
  }, [key]);
  useEffect(() => {
    localStorage.setItem(`habit-tracker-${key}`, JSON.stringify(monthData));
  }, [key, monthData]);
  const days = new Date(year, month, 0).getDate();
  const daily = useMemo(
    () =>
      Array.from({ length: days }, (_, i) => {
        const day = i + 1;
        const total = monthData.habits.reduce(
          (s, h) => s + (h.checks[day] ? 1 : 0),
          0
        );
        return {
          day,
          percent: monthData.habits.length
            ? Math.round((total / monthData.habits.length) * 100)
            : 0,
        };
      }),
    [monthData, days]
  );
  const weekly = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => {
        const subset = daily.filter((d) => Math.floor((d.day - 1) / 7) === i);
        return {
          week: `Week ${i + 1}`,
          percent: subset.length
            ? Math.round(
                subset.reduce((s, d) => s + d.percent, 0) / subset.length
              )
            : 0,
        };
      }),
    [daily]
  );
  const moveMonth = (delta) => {
    const d = new Date(year, month - 1 + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth() + 1);
  };
  const toggle = (id, day) =>
    setMonthData((p) => ({
      ...p,
      habits: p.habits.map((h) =>
        h.id === id
          ? { ...h, checks: { ...h.checks, [day]: !h.checks[day] } }
          : h
      ),
    }));
  const addHabit = () => {
    const name = prompt("Habit name?");
    if (!name?.trim()) return;
    const goal = Number(prompt("Monthly goal (days)", "20")) || 20;
    setMonthData((p) => ({
      ...p,
      habits: [
        ...p.habits,
        { id: crypto.randomUUID(), name: name.trim(), goal, checks: {} },
      ],
    }));
  };
  const editHabit = (h) => {
    const name = prompt("Habit name", h.name);
    if (!name?.trim()) return;
    const goal = Number(prompt("Monthly goal (days)", h.goal));
    setMonthData((p) => ({
      ...p,
      habits: p.habits.map((x) =>
        x.id === h.id
          ? { ...x, name: name.trim(), goal: goal > 0 ? goal : x.goal }
          : x
      ),
    }));
  };
  const deleteHabit = (id) => {
    if (confirm("Delete this habit and its checks?"))
      setMonthData((p) => ({
        ...p,
        habits: p.habits.filter((h) => h.id !== id),
      }));
  };
  const reset = () => {
    if (
      confirm(
        `Clear all habit checks and wellness entries for ${
          monthNames[month - 1]
        } ${year}?`
      )
    )
      setMonthData((p) => ({
        ...p,
        habits: p.habits.map((h) => ({ ...h, checks: {} })),
        wellness: {},
      }));
  };
  const wellness = (day, field, value) =>
    setMonthData((p) => ({
      ...p,
      wellness: {
        ...p.wellness,
        [day]: {
          ...(p.wellness[day] || {}),
          [field]:
            value === ""
              ? ""
              : Math.max(
                  0,
                  Math.min(field === "mood" ? 10 : 12, Number(value))
                ),
        },
      },
    }));
  const wellnessData = { year, month, wellness: monthData.wellness };
  const totalChecks = monthData.habits.reduce(
    (s, h) => s + Object.values(h.checks).filter(Boolean).length,
    0
  );
  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Activity size={18} />
          </div>
          <div>
            <h1>
              Habit<span>space</span>
            </h1>
            <p>YOUR MONTHLY WELLNESS DASHBOARD</p>
          </div>
        </div>
        <div className="header-controls">
          <div className="month-control">
            <button onClick={() => moveMonth(-1)} aria-label="Previous month">
              <ChevronLeft size={17} />
            </button>
            <div>
              <CalendarDays size={15} />
              <strong>
                {monthNames[month - 1]} {year}
              </strong>
            </div>
            <button onClick={() => moveMonth(1)} aria-label="Next month">
              <ChevronRight size={17} />
            </button>
          </div>
          <button className="btn secondary" onClick={reset}>
            <RotateCcw size={14} /> Reset Month
          </button>
          <button className="btn primary" onClick={addHabit}>
            <Plus size={15} /> Add Habit
          </button>
        </div>
      </header>
      <section className="welcome-row">
        <div>
          <div className="eyebrow">MONTHLY OVERVIEW</div>
          <h2>
            Small steps. <span>Better days.</span>
          </h2>
          <p>Build consistency, one check at a time.</p>
        </div>
        <div className="stats">
          <div>
            <span>TRACKING</span>
            <b>{monthData.habits.length}</b>
            <small>active habits</small>
          </div>
          <div>
            <span>COMPLETED</span>
            <b>{totalChecks}</b>
            <small>habit check-ins</small>
          </div>
          <div>
            <span>MONTH</span>
            <b>{days}</b>
            <small>days to grow</small>
          </div>
        </div>
      </section>
      <ProgressCharts daily={daily} weekly={weekly} />
      <HabitGrid
        year={year}
        month={month}
        habits={monthData.habits}
        wellness={monthData.wellness}
        onToggle={toggle}
        onEdit={editHabit}
        onDelete={deleteHabit}
        onWellness={wellness}
      />
      <WellnessTracker data={wellnessData} />
      <footer>
        <span>HABITSPACE · PERSONAL WELLNESS</span>
        <span>
          Saved automatically on this device <i className="save-dot" />
        </span>
      </footer>
    </main>
  );
}
