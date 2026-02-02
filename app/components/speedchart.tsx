"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

type SpeedChartProps = {
  /** [minGHz, avgGHz, maxGHz] */
  data: [number, number, number];
  /** Optional history of avg GHz over time */
  historyAvgGHz?: number[];
};

export default function SpeedChart({
  data,
  historyAvgGHz,
}: SpeedChartProps) {
  const [minGHz, avgGHz, maxGHz] = data;

  const isHistory = historyAvgGHz && historyAvgGHz.length > 0;

  const chartData = isHistory
    ? {
        labels: historyAvgGHz.map((_, i) => `T${i + 1}`),
        datasets: [
          {
            type: "line" as const,
            label: "Avg CPU Speed (GHz)",
            data: historyAvgGHz,
            tension: 0.3,
            pointRadius: 2,
            borderWidth: 2,
            fill: false,
          },
        ],
      }
    : {
        labels: ["Min", "Avg", "Max"],
        datasets: [
          {
            type: "bar" as const,
            label: "CPU Speed (GHz)",
            data: [minGHz, avgGHz, maxGHz],
            borderRadius: 6,
          },
        ],
      };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "GHz",
        },
      },
    },
    plugins: {
      legend: {
        display: true,
      },
    },
  };

  return (
    <div style={{ height: 260 }}>
      <Chart
        type={isHistory ? "line" : "bar"}
        data={chartData}
        options={options}
      />
    </div>
  );
}
