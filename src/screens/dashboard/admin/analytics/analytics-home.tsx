import React from "react";
import { FaChartBar, FaUser, FaMapMarkerAlt } from "react-icons/fa";

const themeColor = "#0D47A1";
const themeColorLight = "#e6f4fa";
const themeColorLighter = "#f6fbfd";
const themeColorDark = "#066b9c";

const dummyStats = [
  { label: "Total Requests", value: 2890, icon: <FaChartBar />, color: "#4169E1" }, // Royal Blue
  { label: "Active Users", value: 1234, icon: <FaUser />, color: "#FFD700" },     // Gold
  { label: "Most Active Region", value: "Kigali", icon: <FaMapMarkerAlt />, color: "#50C878" }, // Emerald Green
];

const dummyBarData = [
  { date: "2024-06-01", total: 100 },
  { date: "2024-06-02", total: 120 },
  { date: "2024-06-03", total: 140 },
  { date: "2024-06-04", total: 110 },
  { date: "2024-06-05", total: 130 },
];

// Update barColors to match stat card colors order
const barColors = ["#4169E1", "#FFD700", "#50C878", "#4169E1", "#FFD700"];

const dummyTableData = [
  { center: "Kigali", requests: 800, processed: 780 },
  { center: "Huye", requests: 400, processed: 390 },
  { center: "Musanze", requests: 300, processed: 295 },
];

// Pie chart dummy data (e.g., gender distribution)
const pieData = [
  { label: "Male", value: 1700, color: themeColor },
  { label: "Female", value: 1190, color: themeColorLight },
];

function PieChart({ data, size = 160 }: { data: { label: string; value: number; color: string }[]; size?: number }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let cumulative = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block', margin: '0 auto' }}>
      {data.map((slice, i) => {
        const [startX, startY] = [
          size / 2 + (size / 2 - 10) * Math.cos(2 * Math.PI * (cumulative / total) - Math.PI / 2),
          size / 2 + (size / 2 - 10) * Math.sin(2 * Math.PI * (cumulative / total) - Math.PI / 2),
        ];
        cumulative += slice.value;
        const [endX, endY] = [
          size / 2 + (size / 2 - 10) * Math.cos(2 * Math.PI * (cumulative / total) - Math.PI / 2),
          size / 2 + (size / 2 - 10) * Math.sin(2 * Math.PI * (cumulative / total) - Math.PI / 2),
        ];
        const largeArcFlag = slice.value / total > 0.5 ? 1 : 0;
        const pathData = [
          `M ${size / 2} ${size / 2}`,
          `L ${startX} ${startY}`,
          `A ${size / 2 - 10} ${size / 2 - 10} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
          'Z',
        ].join(' ');
        return <path key={i} d={pathData} fill={slice.color} stroke="#fff" strokeWidth={2} />;
      })}
    </svg>
  );
}

export const AnalyticsHome = () => {
  return (
    <div style={{ padding: 0, background: themeColorLighter, minHeight: "100vh", fontFamily: 'font-regular, sans-serif' }}>
      {/* Header */}
      <div style={{
        width: "100%",
        background: themeColor,
        padding: "40px 0 32px 0",
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        boxShadow: "0 4px 24px rgba(8,142,206,0.10)",
        marginBottom: 32,
      }}>
        <div style={{
          maxWidth: 900,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}>
          <div style={{
            background: "#fff",
            borderRadius: "50%",
            width: 64,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(8,142,206,0.10)",
          }}>
            <FaChartBar size={36} color={themeColor} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontWeight: 800, fontSize: 36, color: "#fff", letterSpacing: 1, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>Analytics Home</h1>
            {/* Subtitle removed as requested */}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: 32,
        marginBottom: 48,
        maxWidth: 900,
        margin: "0 auto 48px auto",
      }}>
        {dummyStats.map((stat, i) => (
          <div key={stat.label} style={{
            background: stat.color,
            borderRadius: 18,
            boxShadow: "0 4px 16px rgba(8,142,206,0.10)",
            padding: 32,
            display: "flex",
            alignItems: "center",
            gap: 20,
            color: "#fff",
            fontWeight: 700,
            fontSize: 20,
            position: "relative",
            overflow: "hidden",
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          }}>
            <div style={{ fontSize: 36, opacity: 0.92 }}>{stat.icon}</div>
            <div>
              <div style={{ fontSize: 16, opacity: 0.85, fontFamily: 'font-regular, sans-serif' }}>{stat.label}</div>
              <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 1, fontFamily: 'font-bold, sans-serif' }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Pie Chart Section */}
      <div style={{
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 4px 16px rgba(8,142,206,0.10)",
        padding: 40,
        maxWidth: 900,
        margin: "0 auto 40px auto",
        display: 'flex',
        alignItems: 'center',
        gap: 40,
        flexWrap: 'wrap',
        fontFamily: 'font-regular, sans-serif',
      }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h3 style={{ margin: 0, marginBottom: 24, color: themeColor, fontWeight: 800, fontSize: 22, fontFamily: 'font-bold, sans-serif' }}>Gender Distribution</h3>
          <PieChart data={pieData} />
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {pieData.map((slice) => (
              <li key={slice.label} style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ display: 'inline-block', width: 18, height: 18, background: slice.color, borderRadius: '50%', marginRight: 10 }}></span>
                <span style={{ fontWeight: 700, fontFamily: 'font-bold, sans-serif', color: themeColor, fontSize: 16 }}>{slice.label}:</span>
                <span style={{ marginLeft: 8, color: themeColorDark, fontFamily: 'font-regular, sans-serif', fontWeight: 600 }}>{slice.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Simple Bar Chart */}
      <div style={{
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 4px 16px rgba(8,142,206,0.10)",
        padding: 40,
        maxWidth: 900,
        margin: "0 auto 40px auto",
        fontFamily: 'font-regular, sans-serif',
      }}>
        <h3 style={{ margin: 0, marginBottom: 24, color: themeColor, fontWeight: 800, fontSize: 22, fontFamily: 'font-bold, sans-serif' }}>Requests per Day</h3>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 28, height: 180, marginTop: 16 }}>
          {dummyBarData.map((d, idx) => (
            <div key={d.date} style={{ textAlign: "center", flex: 1 }}>
              <div style={{
                background: barColors[idx % barColors.length],
                width: 38,
                height: d.total * 1.3,
                borderRadius: 10,
                margin: "0 auto",
                transition: "height 0.3s, background 0.3s",
                boxShadow: "0 2px 8px rgba(8,142,206,0.10)",
                position: "relative",
              }} />
              <div style={{ fontSize: 14, marginTop: 10, color: themeColorDark, fontWeight: 700, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>{d.date.slice(5)}</div>
              <div style={{ fontSize: 16, color: themeColor, fontWeight: 900, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>{d.total}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: "#fff",
        borderRadius: 18,
        boxShadow: "0 4px 16px rgba(8,142,206,0.10)",
        padding: 40,
        maxWidth: 900,
        margin: "0 auto 40px auto",
        fontFamily: 'font-regular, sans-serif',
      }}>
        <h3 style={{ margin: 0, marginBottom: 24, color: themeColor, fontWeight: 800, fontSize: 22, fontFamily: 'font-bold, sans-serif' }}>Requests by Center</h3>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, borderRadius: 12, overflow: "hidden" }}>
          <thead>
            <tr style={{ background: themeColor }}>
              <th style={{ textAlign: "left", padding: 14, color: "#fff", fontWeight: 800, fontSize: 16, fontFamily: 'font-bold, sans-serif' }}>Center</th>
              <th style={{ textAlign: "right", padding: 14, color: "#fff", fontWeight: 800, fontSize: 16, fontFamily: 'font-bold, sans-serif' }}>Requests</th>
              <th style={{ textAlign: "right", padding: 14, color: "#fff", fontWeight: 800, fontSize: 16, fontFamily: 'font-bold, sans-serif' }}>Processed</th>
            </tr>
          </thead>
          <tbody>
            {dummyTableData.map((row, idx) => (
              <tr key={row.center} style={{ background: idx % 2 === 0 ? themeColorLighter : themeColorLight, transition: "background 0.2s" }}>
                <td style={{ padding: 14, fontWeight: 700, color: themeColorDark, fontFamily: 'font-bold, sans-serif' }}>{row.center}</td>
                <td style={{ padding: 14, textAlign: "right", fontWeight: 700, color: themeColor, fontFamily: 'font-bold, sans-serif' }}>{row.requests}</td>
                <td style={{ padding: 14, textAlign: "right", fontWeight: 700, color: themeColor, fontFamily: 'font-bold, sans-serif' }}>{row.processed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AnalyticsHome; 