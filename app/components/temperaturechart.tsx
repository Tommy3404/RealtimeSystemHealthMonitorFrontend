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

type TemperatureChartProps = {
  coreTempsC: number[];
  historyCpuTempC?: number[];
  targetTempC?: number;
};

export default function TemperatureChart({
  coreTempsC,
  historyCpuTempC,
  targetTempC = 80,
}: TemperatureChartProps) {
  const labels = coreTempsC.map((_, i) => `Core ${i + 1}`);

  const datasets: any[] = [
    {
      type: "bar",
      label: "Core Temp (°C)",
      data: coreTempsC,
      backgroundColor: "#ef4444", // red
      borderRadius: 6,
    },
  ];

  if (targetTempC !== undefined) {
    datasets.push({
      type: "line",
      label: `Target ${targetTempC}°C`,
      data: coreTempsC.map(() => targetTempC),
      borderColor: "#f97316", // orange
      borderDash: [6, 6],
      pointRadius: 0,
      borderWidth: 2,
    });
  }

  if (historyCpuTempC?.length) {
    datasets.push({
      type: "line",
      label: "CPU Temp History",
      data: historyCpuTempC,
      borderColor: "#3b82f6",
      backgroundColor: "rgba(59,130,246,0.15)",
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
            y: { title: { display: true, text: "°C" } },
          },
        }}
      />
    </div>
  );
}
