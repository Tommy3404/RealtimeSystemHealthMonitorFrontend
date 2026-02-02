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

type Props = {
  perCorePercent: number[];
  historyCpuLoad?: number[];
};

export default function CpuChart({
  perCorePercent,
  historyCpuLoad,
}: Props) {
  const labels = perCorePercent.map((_, i) => `Core ${i + 1}`);

  const datasets: any[] = [
    {
      type: "bar",
      label: "Per-Core Usage (%)",
      data: perCorePercent,
      borderRadius: 4,
    },
  ];

  if (historyCpuLoad?.length) {
    datasets.push({
      type: "line",
      label: "Overall CPU Load",
      data: historyCpuLoad,
      tension: 0.3,
      pointRadius: 2,
      borderWidth: 2,
      fill: false,
    });
  }

  const data = {
    labels,
    datasets,
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        min: 0,
        max: 100,
        title: {
          display: true,
          text: "CPU %",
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
