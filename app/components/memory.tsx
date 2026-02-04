"use client";

import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart, Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

type MemoryChartProps = {
  /** Used memory percentage (0–100) */
  usedPercent: number;
  /** Optional history of used memory percentage */
  historyMemUsedPercent?: number[];
};

export default function MemoryChart({
  usedPercent,
  historyMemUsedPercent,
}: MemoryChartProps) {
  const hasHistory =
    historyMemUsedPercent && historyMemUsedPercent.length > 0;

  // ----- Doughnut (Used vs Free) -----
  const doughnutData = {
    labels: ["Used", "Free"],
    datasets: [
      {
        data: [usedPercent, 100 - usedPercent],
        backgroundColor: [
          "#ef4444", // Used - red
          "#22c55e", // Free - green
        ],
        hoverBackgroundColor: [
          "#dc2626",
          "#16a34a",
        ],
        borderWidth: 0,
      },
    ],
  };

  // ----- Line (History) -----
  const lineData = {
    labels: historyMemUsedPercent?.map((_, i) => `T${i + 1}`),
    datasets: [
      {
        label: "Memory Used (%)",
        data: historyMemUsedPercent,
        borderColor: "#3b82f6", // blue
        backgroundColor: "rgba(59, 130, 246, 0.15)",
        tension: 0.3,
        pointRadius: 2,
        pointBackgroundColor: "#3b82f6",
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: hasHistory
      ? {
          y: {
            min: 0,
            max: 100,
            title: {
              display: true,
              text: "Memory Used (%)",
            },
          },
        }
      : undefined,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      tooltip: {
        callbacks: {
          label: (ctx: any) => `${ctx.parsed}%`,
        },
      },
    },
  };

  return (
    <div style={{ height: 260 }}>
      {hasHistory ? (
        <Chart type="line" data={lineData} options={options} />
      ) : (
        <Doughnut data={doughnutData} options={options} />
      )}
    </div>
  );
}
