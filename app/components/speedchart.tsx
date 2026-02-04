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
import { ChartData } from "chart.js";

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
  data: [number, number, number]; // [min, avg, max]
  historyAvgGHz?: number[];
};

export default function SpeedChart({
  data,
  historyAvgGHz,
}: SpeedChartProps) {
  const [min, avg, max] = data;
  const hasHistory = historyAvgGHz && historyAvgGHz.length > 0;

  const chartData: ChartData<"line" | "bar", number[], string> = hasHistory
    ? {
        labels: historyAvgGHz.map((_, i) => `T${i + 1}`),
        datasets: [
          {
            type: "line",
            label: "Avg CPU Speed (GHz)",
            data: historyAvgGHz,
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59,130,246,0.15)",
            tension: 0.3,
            pointRadius: 2,
            borderWidth: 2,
            fill: true,
          },
        ],
      }
    : {
        labels: ["Min", "Avg", "Max"],
        datasets: [
          {
            type: "bar",
            label: "CPU Speed (GHz)",
            data: [min, avg, max],
            backgroundColor: [
              "#22c55e", // min - green
              "#3b82f6", // avg - blue
              "#f97316", // max - orange
            ],
            borderRadius: 6,
          },
        ],
      };

  return (
    <div style={{ height: 260 }}>
      <Chart
        type={hasHistory ? "line" : "bar"}
        data={chartData}
        options={{
          responsive: true,
          scales: {
            y: { title: { display: true, text: "GHz" } },
          },
        }}
      />
    </div>
  );
}
