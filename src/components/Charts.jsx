import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

const ChartCard = ({ title, children }) => (
  <section className="panel chart-card">
    <div className="panel-title">{title}</div>
    <div className="chart-area">{children}</div>
  </section>
);

export function ProgressCharts({ daily, weekly }) {
  return (
    <div className="charts-grid">
      <ChartCard title="Daily Progress">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={daily}
            margin={{ top: 8, right: 8, left: -22, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="#e8e8e8" />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip formatter={(v) => `${v}%`} />
            <Bar
              dataKey="percent"
              fill="#171717"
              radius={[2, 2, 0, 0]}
              maxBarSize={18}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Weekly Progress">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weekly}
            margin={{ top: 8, right: 8, left: -22, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="#e8e8e8" />
            <XAxis
              dataKey="week"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip formatter={(v) => `${v}%`} />
            <Bar
              dataKey="percent"
              fill="#171717"
              radius={[3, 3, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
export function WellnessChart({ data }) {
  return (
    <div className="panel wellness-chart">
      <div className="panel-title">
        Mood & Sleep{" "}
        <span className="muted">Daily wellness · Mood 1–10 / Sleep 0–12h</span>
      </div>
      <div className="chart-area tall">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 12, left: -22, bottom: 0 }}
          >
            <CartesianGrid stroke="#e8e8e8" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="mood"
              domain={[0, 10]}
              ticks={[0, 2, 4, 6, 8, 10]}
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="sleep"
              orientation="right"
              domain={[0, 12]}
              ticks={[0, 3, 6, 9, 12]}
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            <Line
              yAxisId="mood"
              type="monotone"
              dataKey="mood"
              name="Mood"
              stroke="#171717"
              strokeWidth={2}
              dot={{ r: 2 }}
              connectNulls
            />
            <Line
              yAxisId="sleep"
              type="monotone"
              dataKey="sleep"
              name="Sleep (hrs)"
              stroke="#999"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={{ r: 2 }}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
