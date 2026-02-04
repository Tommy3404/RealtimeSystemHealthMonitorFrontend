"use client";

import { useEffect, useState } from "react";

export default function DateTime() {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000); // update every second

    return () => clearInterval(interval);
  }, []);

  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = now.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <span style={{ fontSize: 14, color: "#6b7280" }}>
        Current Date
      </span>
      <span style={{ fontSize: 18, fontWeight: 600 }}>
        {formattedDate}
      </span>

      <span style={{ fontSize: 14, color: "#6b7280", marginTop: 8 }}>
        Current Time
      </span>
      <span style={{ fontSize: 24, fontWeight: 700 }}>
        {formattedTime}
      </span>
    </div>
  );
}
