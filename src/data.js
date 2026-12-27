export const starterHabits = [
  { id: "h1", name: "Workout", goal: 20 },
  { id: "h2", name: "Read 20 mins", goal: 25 },
  { id: "h3", name: "Drink 2L Water", goal: 25 },
  { id: "h4", name: "Meditate", goal: 20 },
  { id: "h5", name: "Deep Work", goal: 22 },
  { id: "h6", name: "No Sugar", goal: 25 },
  { id: "h7", name: "Sleep before 11pm", goal: 22 },
  { id: "h8", name: "Journal", goal: 20 },
  { id: "h9", name: "Fajr (ফজর)", goal: 30 },
  { id: "h10", name: "Dhuhr / Johor (জোহর)", goal: 30 },
  { id: "h11", name: "Asr / Asor (আসর)", goal: 30 },
  { id: "h12", name: "Maghrib (মাগরিব)", goal: 30 },
  { id: "h13", name: "Isha / Esha (ইশা)", goal: 30 },
];
export const makeInitialMonth = (monthKey) => {
  const habits = starterHabits.map((h) => ({ ...h, checks: {} }));
  const wellness = {};
  // A small, plausible first-week sample so charts have something to show.
  /*   for (let day = 1; day <= 7; day++) {
    habits.forEach((h, i) => { if ((day + i * 2) % 4 !== 0 && (day + i) % 5 !== 0) h.checks[day] = true; });
    wellness[day] = { mood: [7,8,6,7,8,7,9][day-1], sleep: [7.5,8,6.5,7,8,7.5,8.5][day-1] };
  } */
  return { habits, wellness };
};
