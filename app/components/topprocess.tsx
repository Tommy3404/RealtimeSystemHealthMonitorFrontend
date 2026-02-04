"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

type Process = {
  name: string;
  cpuPercent: number;
  ramMB?: number;
};

type TopProcessesChartProps = {
  /** Top processes sorted by CPU or RAM (top 5 recommended) */
  processes: Process[];
};

export default function TopProcessesChart({
  processes,
}: TopProcessesChartProps) {
  const labels = processes.map((p) => p.name);

  const datasets: any[] = [
    {
      label: "CPU %",
      data: processes.map((p) => p.cpuPercent),
      backgroundColor: "#3b82f6", // blue
      borderRadius: 6,
    },
  ];

  // Optional RAM dataset
  if (processes.some((p) => p.ramMB !== undefined)) {
    datasets.push({
      label: "RAM (MB)",
      data: processes.map((p) => p.ramMB ?? 0),
      backgroundColor: "#22c55e", // green
      borderRadius: 6,
    });
  }

  const data = {
    labels,
    datasets,
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y" as const, // horizontal bars
    scales: {
      x: {
        title: {
          display: true,
          text: "Usage",
        },
      },
    },
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      tooltip: {
        callbacks: {
          label: (ctx: any) => {
            const label = ctx.dataset.label;
            const value = ctx.parsed.x;
            return label === "CPU %"
              ? `${label}: ${value}%`
              : `${label}: ${value} MB`;
          },
        },
      },
    },
  };

  return (
    <div style={{ height: 300 }}>
      <Chart type="bar" data={data} options={options} />
    </div>
  );
}
