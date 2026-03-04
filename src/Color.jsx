import React, { useEffect, useState } from "react";

export default function Color() {
  const [now, setNow] = useState(new Date());
  const [is24h, setIs24h] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t); // cleanup
  }, []);

  const timeStr = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !is24h,
  });

  const dateStr = now.toLocaleDateString([], {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div style={{ maxWidth: 420, margin: "60px auto", textAlign: "center" }}>
      <h1>Clock App</h1>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: 16,
          padding: 24,
          marginTop: 12,
        }}
      >  
        <div style={{ fontSize: 48, fontWeight: 700, lineHeight: 1 }}>
          {timeStr}
        </div>
        <div style={{ marginTop: 8, opacity: 0.7 }}>{dateStr}</div>

        <button
          onClick={() => setIs24h((v) => !v)}
          style={{ marginTop: 16, padding: "8px 14px", cursor: "pointer" }}
        >
          Switch to {is24h ? "12h" : "24h"}
        </button>
      </div>
    </div>
  );
}
