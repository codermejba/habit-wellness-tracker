# Habit & Wellness Tracker

A responsive, minimalist habit and wellness dashboard built with React. Track monthly habits, monitor daily and weekly progress, and record mood and sleep—all in one clean, spreadsheet-inspired interface.

## Features

- **Monthly dashboard** with month/year navigation and automatically generated calendar dates
- **Habit checklist** with daily completion toggles
- **Habit management** to add, rename, set monthly goals, and delete habits
- **Daily progress chart** showing completion percentage for each day
- **Weekly progress chart** showing average completion across each week
- **Habit summaries** for goal, completed days, and completion percentage
- **Mood tracking** on a 1–10 scale
- **Sleep tracking** in hours (0–12)
- **Wellness visualization** to compare mood and sleep throughout the month
- **Monthly reset** with confirmation
- **Responsive layout** with a horizontally scrollable habit grid on smaller screens
- **Automatic localStorage persistence** keyed by `YYYY-MM`, so data is saved separately for each month
- **Sample habits and first-week entries** included to make the dashboard useful on first launch

## Tech Stack

- React
- JavaScript
- Tailwind CSS
- Recharts
- Lucide React
- Vite
- Browser localStorage

## Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) and npm.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/habit-wellness-tracker.git
   ```

2. Move into the project directory:

   ```bash
   cd habit-wellness-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Data & Privacy

The app stores habits, checkmarks, and wellness entries in your browser's `localStorage`, separated by month using a `YYYY-MM` key.

- Data stays in the browser on the device where you use the app.
- Clearing browser storage may remove saved tracker data.
- Data does not automatically sync between devices or browsers.

## Screenshots

_Add screenshots of the dashboard here to showcase the app._

## Future Improvements

- Habit streak tracking
- Export and import monthly data
- Optional reminders
- Dark mode
- Cloud backup and cross-device sync

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

Made with React and a focus on consistency, clarity, and everyday wellness.
