"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

type NetworkActivityChartProps = {
  /** Download history in MB/s */
  historyNetDownMBps: number[];
  /** Upload history in MB/s */
  historyNetUpMBps: number[];
};

export default function NetworkActivityChart({
  historyNetDownMBps,
  historyNetUpMBps,
}: NetworkActivityChartProps) {
  const labels = historyNetDownMBps.map((_, i) => `T${i + 1}`);

  const data = {
    labels,
    datasets: [
      {
        label: "Download (MB/s)",
        data: historyNetDownMBps,
        borderColor: "#22c55e", // green
        backgroundColor: "rgba(34,197,94,0.15)",
        tension: 0.3,
        pointRadius: 2,
        borderWidth: 2,
        fill: true,
      },
      {
        label: "Upload (MB/s)",
        data: historyNetUpMBps,
        borderColor: "#3b82f6", // blue
        backgroundColor: "rgba(59,130,246,0.15)",
        tension: 0.3,
        pointRadius: 2,
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        title: {
          display: true,
          text: "MB/s",
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      tooltip: {
        callbacks: {
          label: (ctx: any) =>
            `${ctx.dataset.label}: ${ctx.parsed.y} MB/s`,
        },
      },
    },
  };

  return (
    <div style={{ height: 280 }}>
      <Chart type="line" data={data} options={options} />
    </div>
  );
}
