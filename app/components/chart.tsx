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

type CpuChartProps = {
  perCorePercent: number[];
  historyCpuLoad?: number[];
};

export default function CpuChart({
  perCorePercent,
  historyCpuLoad,
}: CpuChartProps) {
  const labels = perCorePercent.map((_, i) => `Core ${i + 1}`);

  const datasets: any[] = [
    {
      type: "bar",
      label: "Per-Core Usage (%)",
      data: perCorePercent,
      backgroundColor: "#3b82f6", // blue
      borderRadius: 6,
    },
  ];

  if (historyCpuLoad?.length) {
    datasets.push({
      type: "line",
      label: "Overall CPU Load",
      data: historyCpuLoad,
      borderColor: "#22c55e", // green
      backgroundColor: "rgba(34,197,94,0.15)",
      tension: 0.3,
      pointRadius: 2,
      borderWidth: 2,
      fill: true,
    });
  }

  return (
    <div style={{ height: 280 }}>
      <Chart
        type="bar"
        data={{ labels, datasets }}
        options={{
          responsive: true,
          scales: {
            y: { min: 0, max: 100, title: { display: true, text: "%" } },
          },
        }}
      />
    </div>
  );
}
