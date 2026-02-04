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

type DiskActivityChartProps = {
  /** History of disk read MB/s */
  historyDiskReadMBps?: number[];
  /** History of disk write MB/s */
  historyDiskWriteMBps?: number[];
  /** Snapshot-only values (used if no history exists) */
  snapshotReadMBps?: number;
  snapshotWriteMBps?: number;
};

export default function DiskActivityChart({
  historyDiskReadMBps,
  historyDiskWriteMBps,
  snapshotReadMBps,
  snapshotWriteMBps,
}: DiskActivityChartProps) {
  const hasHistory =
    historyDiskReadMBps?.length && historyDiskWriteMBps?.length;

  // -------- LINE CHART (history exists) --------
  if (hasHistory) {
    const lineData = {
      labels: historyDiskReadMBps!.map((_, i) => `T${i + 1}`),
      datasets: [
        {
          label: "Read (MB/s)",
          data: historyDiskReadMBps,
          borderColor: "#3b82f6", // blue
          backgroundColor: "rgba(59,130,246,0.15)",
          tension: 0.3,
          pointRadius: 2,
          borderWidth: 2,
          fill: true,
        },
        {
          label: "Write (MB/s)",
          data: historyDiskWriteMBps,
          borderColor: "#f97316", // orange
          backgroundColor: "rgba(249,115,22,0.15)",
          tension: 0.3,
          pointRadius: 2,
          borderWidth: 2,
          fill: true,
        },
      ],
    };

    return (
      <div style={{ height: 280 }}>
        <Chart
          type="line"
          data={lineData}
          options={{
            responsive: true,
            scales: {
              y: {
                title: {
                  display: true,
                  text: "MB/s",
                },
              },
            },
          }}
        />
      </div>
    );
  }

  // -------- SNAPSHOT BAR CHART --------
  const barData = {
    labels: ["Read", "Write"],
    datasets: [
      {
        label: "Disk Throughput (MB/s)",
        data: [snapshotReadMBps ?? 0, snapshotWriteMBps ?? 0],
        backgroundColor: [
          "#3b82f6", // read - blue
          "#f97316", // write - orange
        ],
        borderRadius: 6,
      },
    ],
  };

  return (
    <div style={{ height: 220 }}>
      <Chart
        type="bar"
        data={barData}
        options={{
          responsive: true,
          indexAxis: "y", // horizontal bars
          scales: {
            x: {
              title: {
                display: true,
                text: "MB/s",
              },
            },
          },
        }}
      />
    </div>
  );
}
