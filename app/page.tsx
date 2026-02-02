import CpuChart from "./components/chart";
import SpeedChart from "./components/speedchart";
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
      </div>
      <div className={styles.memory}>
        <h2>Memory Usage</h2>
      </div>
      <div className={styles.diskusage}>
        <h2>Disk Usage</h2>
      </div>
      <div className={styles.activity}>
        <h2>Disk Activity</h2>
      </div>
      <div className={styles.network}>
        <h2>Network Activity</h2>
      </div>
      <div className={styles.processes}>
        <h2>Top Processes</h2>
      </div>
      <div className={styles.uptime}>
        <h2>System Uptime</h2>
      </div>
      <div className={styles.datetime}>
        <h2>Current Date & Time</h2>
      </div>
    </div>
  );
}
