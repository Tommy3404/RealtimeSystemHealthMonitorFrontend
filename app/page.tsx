import DiskActivityChart from "./components/activity";
import CpuChart from "./components/chart";
import DateTime from "./components/datetime";
import MemoryChart from "./components/memory";
import NetworkActivityChart from "./components/networkchart";
import SpeedChart from "./components/speedchart";
import TemperatureChart from "./components/temperaturechart";
import TopProcessesChart from "./components/topprocess";
import UptimeChart from "./components/uptime";
import DiskChart from "./components/usagechart";
import styles from "./page.module.css";

export default function Page() {
  return (
    <div>
      <div className={styles.header}>
        <h1>FHNW Realtime System Health Monitor</h1>
      </div>

    <div className={styles.load}>
        <h2>CPU Load</h2>
        <CpuChart
      perCorePercent={[35, 55, 20, 75, 60, 40, 50, 30]}
      historyCpuLoad={[45, 48, 52, 50, 55, 53, 58, 60]}
    />
      </div>

          <div className={styles.speed}>
        <h2>CPU Speed</h2>

        <SpeedChart data={[2.1, 3.4, 4.6]} />

        <SpeedChart
          data={[2.1, 3.4, 4.6]}
          historyAvgGHz={[3.2, 3.3, 3.4, 3.5, 3.45]}
        />
      </div>
      <div className={styles.temperature}>
        <h2>CPU Temperature</h2>
        <TemperatureChart
  coreTempsC={[62, 65, 67, 64, 69, 71, 68, 66]}
  targetTempC={80}
/>

<TemperatureChart
  coreTempsC={[62, 65, 67, 64]}
  historyCpuTempC={[60, 61, 63, 65, 66, 67]}
  targetTempC={80}
/>

      </div>
      <div className={styles.memory}>
        <h2>Memory Usage</h2>
<MemoryChart usedPercent={63} />

<MemoryChart
  usedPercent={63}
  historyMemUsedPercent={[45, 48, 50, 55, 58, 60, 63]}
/>

      </div>
      <div className={styles.diskusage}>
        <h2>Disk Usage</h2>
        <DiskChart usedPercent={72} />

      </div>
      <div className={styles.activity}>
        <h2>Disk Activity</h2>
        <DiskActivityChart
  historyDiskReadMBps={[120, 140, 135, 160, 150]}
  historyDiskWriteMBps={[60, 70, 65, 80, 75]}
/>
  <DiskActivityChart
  snapshotReadMBps={148}
  snapshotWriteMBps={72}
/>

      </div>
      <div className={styles.network}>
        <h2>Network Activity</h2>
        <NetworkActivityChart
  historyNetDownMBps={[12, 18, 25, 20, 30, 28]}
  historyNetUpMBps={[4, 6, 5, 7, 9, 8]}
/>

      </div>
      <div className={styles.processes}>
        <h2>Top Processes</h2>
        <TopProcessesChart
  processes={[
    { name: "chrome", cpuPercent: 32, ramMB: 1800 },
    { name: "node", cpuPercent: 21, ramMB: 950 },
    { name: "docker", cpuPercent: 18, ramMB: 1200 },
    { name: "code", cpuPercent: 14, ramMB: 700 },
    { name: "postgres", cpuPercent: 9, ramMB: 650 },
  ]}
/>

      </div>
      <div className={styles.uptime}>
        <h2>System Uptime</h2>
        <UptimeChart uptimeSeconds={93742} />

      </div>
      <div className={styles.datetime}>
        <h2>Current Date & Time</h2>
        <DateTime />

      </div>
    </div>
  );
}
