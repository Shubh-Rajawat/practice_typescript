import React, { useState } from "react";

// Example appointment data
const appointments = [
  {
    id: 1,
    title: "In Person: John Doe",
    type: "in-person",
    date: "2025-04-03",
    time: "10:00",
    status: "confirmed",
  },
  {
    id: 2,
    title: "Online: Jane Smith",
    type: "online",
    date: "2025-04-03",
    time: "14:00",
    status: "pending",
  },
  {
    id: 3,
    title: "In Person: Alice",
    type: "in-person",
    date: "2025-04-10",
    time: "09:30",
    status: "cancelled",
  },
  {
    id: 4,
    title: "Online: Bob",
    type: "online",
    date: "2025-04-15",
    time: "16:00",
    status: "confirmed",
  },
];

// Helper to get all days in April 2025
const getApril2025Days = () => {
  const days = [];
  for (let i = 1; i <= 30; i++) {
    days.push(`2025-04-${i.toString().padStart(2, "0")}`);
  }
  return days;
};

function CalendarView() {
  const days = getApril2025Days();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
        <div key={d} style={{ fontWeight: "bold", textAlign: "center" }}>{d}</div>
      ))}
      {/* April 2025 starts on Tuesday, so add one empty cell for Monday */}
      <div></div>
      {days.map((date) => (
        <div
          key={date}
          style={{
            minHeight: 80,
            border: "1px solid #eee",
            padding: 6,
            background: "#fff",
            borderRadius: 6,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{parseInt(date.slice(-2))}</div>
          <div>
            {appointments
              .filter((a) => a.date === date)
              .map((a) => (
                <div
                  key={a.id}
                  style={{
                    background: a.type === "in-person" ? "#28a745" : "#007bff",
                    color: "#fff",
                    borderRadius: 4,
                    padding: "2px 6px",
                    fontSize: 12,
                    marginBottom: 2,
                  }}
                  title={a.title}
                >
                  {a.type === "in-person" ? "🏢" : "💻"} {a.title.split(": ")[1]}
                  <span style={{ float: "right", fontWeight: 400, fontSize: 11 }}>
                    {a.time}
                  </span>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ListView() {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
      <thead>
        <tr style={{ background: "#f8f9fa" }}>
          <th style={{ padding: 8, border: "1px solid #eee" }}>Date</th>
          <th style={{ padding: 8, border: "1px solid #eee" }}>Time</th>
          <th style={{ padding: 8, border: "1px solid #eee" }}>Type</th>
          <th style={{ padding: 8, border: "1px solid #eee" }}>Title</th>
          <th style={{ padding: 8, border: "1px solid #eee" }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {appointments.map((a) => (
          <tr key={a.id}>
            <td style={{ padding: 8, border: "1px solid #eee" }}>{a.date}</td>
            <td style={{ padding: 8, border: "1px solid #eee" }}>{a.time}</td>
            <td style={{ padding: 8, border: "1px solid #eee" }}>
              {a.type === "in-person" ? (
                <span style={{ color: "#28a745" }}>In Person</span>
              ) : (
                <span style={{ color: "#007bff" }}>Online</span>
              )}
            </td>
            <td style={{ padding: 8, border: "1px solid #eee" }}>{a.title.split(": ")[1]}</td>
            <td style={{ padding: 8, border: "1px solid #eee" }}>
              <span
                style={{
                  background:
                    a.status === "confirmed"
                      ? "#28a745"
                      : a.status === "pending"
                      ? "#fb8500"
                      : a.status === "cancelled"
                      ? "#dc3545"
                      : "#6c757d",
                  color: "#fff",
                  borderRadius: 12,
                  padding: "2px 10px",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AppointmentCalendar() {
  const [view, setView] = useState<"calendar" | "list">("calendar");

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <button
          onClick={() => setView("calendar")}
          style={{
            fontWeight: view === "calendar" ? "bold" : "normal",
            background: view === "calendar" ? "#667eea" : "#f3f4f6",
            color: view === "calendar" ? "#fff" : "#333",
            border: "none",
            borderRadius: 6,
            padding: "8px 18px",
            cursor: "pointer",
          }}
        >
          Calendar View
        </button>
        <button
          onClick={() => setView("list")}
          style={{
            fontWeight: view === "list" ? "bold" : "normal",
            background: view === "list" ? "#667eea" : "#f3f4f6",
            color: view === "list" ? "#fff" : "#333",
            border: "none",
            borderRadius: 6,
            padding: "8px 18px",
            cursor: "pointer",
          }}
        >
          List View
        </button>
      </div>
      {view === "calendar" ? <CalendarView /> : <ListView />}
    </div>
  );
} 