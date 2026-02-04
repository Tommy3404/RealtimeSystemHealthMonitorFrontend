"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

type DiskChartProps = {
  /** Used disk percentage (0–100) */
  usedPercent: number;
};

export default function DiskChart({ usedPercent }: DiskChartProps) {
  const data = {
    labels: ["Used", "Free"],
    datasets: [
      {
        data: [usedPercent, 100 - usedPercent],
        backgroundColor: [
          "#f97316", // Used - orange (disk pressure)
          "#22c55e", // Free - green
        ],
        hoverBackgroundColor: [
          "#ea580c",
          "#16a34a",
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      tooltip: {
        callbacks: {
          label: (ctx: any) => `${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
  };

  return (
    <div style={{ height: 240 }}>
      <Doughnut data={data} options={options} />
    </div>
  );
}
