"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip);

type UptimeChartProps = {
  /** Uptime in seconds */
  uptimeSeconds: number;
};

function formatUptime(seconds: number) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export default function UptimeChart({ uptimeSeconds }: UptimeChartProps) {
  // Visual-only gauge fill (caps at 24h for aesthetics)
  const maxSeconds = 86400;
  const clamped = Math.min(uptimeSeconds, maxSeconds);
  const percent = (clamped / maxSeconds) * 100;

  const data = {
    datasets: [
      {
        data: [percent, 100 - percent],
        backgroundColor: [
          "#22c55e", // green (uptime)
          "#e5e7eb", // gray background
        ],
        borderWidth: 0,
        circumference: 180, // half circle (gauge feel)
        rotation: -90,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "75%",
    plugins: {
      tooltip: { enabled: false },
    },
  };

  return (
    <div
      style={{
        height: 220,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Doughnut data={data} options={options} />

      {/* Center text */}
      <div
        style={{
          position: "absolute",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 14, color: "#6b7280" }}>
          System Uptime
        </div>
        <div style={{ fontSize: 22, fontWeight: 600 }}>
          {formatUptime(uptimeSeconds)}
        </div>
      </div>
    </div>
  );
}
