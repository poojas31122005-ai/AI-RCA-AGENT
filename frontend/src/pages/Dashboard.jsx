import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import Charts from "../components/Charts";

function Dashboard() {
  const navigate = useNavigate();

  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [user] = useState("Administrator");
  const [notification] = useState("🚨 AI detected abnormal CPU usage on Server-01");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      setDate(new Date().toLocaleDateString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!document.getElementById("dashboard-style")) {
      const style = document.createElement("style");
      style.id = "dashboard-style";
      style.innerHTML = `
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 10px rgba(59,130,246,.25); }
          50% { box-shadow: 0 0 35px rgba(59,130,246,.45); }
          100% { box-shadow: 0 0 10px rgba(59,130,246,.25); }
        }
        @keyframes floatCard {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          minHeight: "100vh",
          padding: "40px",
          color: "white",
          background: "linear-gradient(135deg,#020617 0%,#0f172a 25%,#111827 60%,#1e293b 100%)",
          backgroundSize: "300% 300%",
          animation: "gradientMove 14s ease infinite",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "45px",
                margin: 0,
                color: "#60a5fa",
                fontWeight: "bold",
                textShadow: `
                  0 0 12px #3b82f6,
                  0 0 22px #2563eb,
                  0 0 45px #1d4ed8
                `,
              }}
            >
              🛡️ AegisAI Dashboard
            </h1>
            <p style={{ marginTop: "12px", color: "#94a3b8", fontSize: "16px" }}>
              AI Powered Root Cause Analysis Platform
            </p>
            <div
              style={{
                marginTop: "15px",
                display: "flex",
                gap: "25px",
                flexWrap: "wrap",
                fontSize: "16px",
                color: "#cbd5e1",
              }}
            >
              <span>📅 {date}</span>
              <span>🕒 {time}</span>
              <span>👤 {user}</span>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(90deg,#22c55e,#16a34a)",
              padding: "14px 28px",
              borderRadius: "30px",
              fontWeight: "bold",
              fontSize: "17px",
              animation: "pulseGlow 2s infinite",
            }}
          >
            🟢 AI Engine Online
          </div>
        </div>

        {/* Alert */}
        <div
          style={{
            marginTop: "30px",
            padding: "18px",
            borderRadius: "18px",
            background: "linear-gradient(90deg,#ef4444,#dc2626,#991b1b)",
            boxShadow: "0 0 30px rgba(239,68,68,.35)",
            fontWeight: "bold",
            fontSize: "17px",
          }}
        >
          {notification}
        </div>

        {/* Welcome Card */}
        <div
          style={{
            marginTop: "30px",
            padding: "28px",
            borderRadius: "22px",
            background: "rgba(15,23,42,.65)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255,255,255,.08)",
            boxShadow: "0 12px 35px rgba(0,0,0,.35)",
          }}
        >
          <h2>👋 Welcome Back</h2>
          <p style={{ color: "#cbd5e1", lineHeight: "30px", fontSize: "16px" }}>
            AegisAI continuously monitors infrastructure logs, predicts future failures, identifies the root cause of incidents, and recommends automated self-healing actions before service disruption occurs.
          </p>
        </div>

        {/* Statistics */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "35px",
          }}
        >
          <StatCard title="🚨 Active Incidents" value="25" />
          <StatCard title="✅ Resolved" value="22" />
          <StatCard title="🤖 Predictions" value="12" />
          <StatCard title="🖥 Servers" value="12" />
        </div>

        {/* Risk Score & AI Health */}
        <div
          style={{
            marginTop: "35px",
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "25px",
          }}
        >
          {/* Risk Card */}
          <div
            style={{
              background: "rgba(15,23,42,.65)",
              backdropFilter: "blur(25px)",
              border: "1px solid rgba(255,255,255,.08)",
              borderRadius: "22px",
              padding: "30px",
              boxShadow: "0 12px 35px rgba(0,0,0,.35)",
            }}
          >
            <h2>⚠️ AI Risk Analysis</h2>
            <h1 style={{ fontSize: "65px", color: "#ef4444", marginTop: "10px" }}>92%</h1>

            <div
              style={{
                width: "100%",
                height: "16px",
                background: "#334155",
                borderRadius: "20px",
                overflow: "hidden",
                marginTop: "20px",
              }}
            >
              <div
                style={{
                  width: "92%",
                  height: "16px",
                  borderRadius: "20px",
                  background: "linear-gradient(90deg,#ef4444,#f97316)",
                }}
              />
            </div>

            <p style={{ color: "#cbd5e1", marginTop: "18px", lineHeight: "30px" }}>
              AI predicts a very high probability of database timeout due to increasing CPU utilization and exhausted connection pools.
            </p>
          </div>

          {/* AI Health */}
          <div
            style={{
              background: "rgba(15,23,42,.65)",
              backdropFilter: "blur(25px)",
              border: "1px solid rgba(255,255,255,.08)",
              borderRadius: "22px",
              padding: "30px",
              textAlign: "center",
              boxShadow: "0 12px 35px rgba(0,0,0,.35)",
            }}
          >
            <h2>🤖 AI Health</h2>

            <div
              style={{
                margin: "25px auto",
                width: "180px",
                height: "180px",
                borderRadius: "50%",
                background: "conic-gradient(#22c55e 88%,#334155 0%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "135px",
                  height: "135px",
                  borderRadius: "50%",
                  background: "#0f172a",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "35px",
                  fontWeight: "bold",
                }}
              >
                88%
              </div>
            </div>

            <p style={{ color: "#22c55e", fontWeight: "bold", fontSize: "18px" }}>Healthy</p>
          </div>
        </div>

        {/* Resource Usage */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(15,23,42,.65)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: "22px",
            padding: "30px",
            boxShadow: "0 12px 35px rgba(0,0,0,.35)",
          }}
        >
          <h2>🖥️ System Resources</h2>

          <ResourceBar title="CPU Usage" value="95%" width="95%" color="#ef4444" />
          <ResourceBar title="Memory Usage" value="74%" width="74%" color="#f59e0b" />
          <ResourceBar title="Disk Usage" value="62%" width="62%" color="#3b82f6" />
          <ResourceBar title="Network Traffic" value="84%" width="84%" color="#22c55e" />
        </div>

        {/* Quick Actions */}
        <div
          style={{
            marginTop: "35px",
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
          }}
        >
          <button onClick={() => navigate("/analysis")} style={actionButton}>
            📄 Incident Analysis
          </button>
          <button onClick={() => navigate("/predictions")} style={actionButton}>
            🤖 AI Predictions
          </button>
          <button onClick={() => navigate("/reports")} style={actionButton}>
            📑 Reports
          </button>
          <button onClick={() => navigate("/copilot")} style={actionButton}>
            💬 AI Copilot
          </button>
        </div>

        {/* CPU Usage Graph */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(15,23,42,.65)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: "22px",
            padding: "30px",
            boxShadow: "0 12px 35px rgba(0,0,0,.35)",
          }}
        >
          <h2>📈 Live CPU Usage</h2>
          <Charts />
        </div>

        {/* Live Server Status */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
            marginTop: "35px",
          }}
        >
          <ServerCard server="Server-01" status="Critical" color="#ef4444" />
          <ServerCard server="Server-02" status="Healthy" color="#22c55e" />
          <ServerCard server="Server-03" status="Warning" color="#f59e0b" />
          <ServerCard server="Server-04" status="Healthy" color="#3b82f6" />
        </div>

        {/* AI Recommendation */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(15,23,42,.65)",
            backdropFilter: "blur(25px)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: "22px",
            padding: "30px",
            boxShadow: "0 12px 35px rgba(0,0,0,.35)",
          }}
        >
          <h2>🤖 AI Recommendation</h2>
          <p style={{ marginTop: "18px", color: "#cbd5e1", lineHeight: "32px", fontSize: "16px" }}>
            AI has detected continuous CPU spikes together with increasing database latency. Based on historical incident patterns, the probability of a production outage is extremely high. Immediate scaling, restarting the database connection pool, and enabling auto-healing are strongly recommended.
          </p>
        </div>

        {/* Incident Timeline */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(15,23,42,.65)",
            backdropFilter: "blur(25px)",
            borderRadius: "22px",
            border: "1px solid rgba(255,255,255,.08)",
            padding: "30px",
          }}
        >
          <h2>📅 Incident Timeline</h2>
          <div style={{ marginTop: "25px" }}>
            <Timeline time="10:05 AM" text="CPU Usage crossed 80%" />
            <Timeline time="10:08 AM" text="Database Response Time Increased" />
            <Timeline time="10:11 AM" text="Connection Pool Exhausted" />
            <Timeline time="10:14 AM" text="AI Generated Critical Alert" />
            <Timeline time="10:15 AM" text="Self-Healing Recommendation Generated" />
          </div>
        </div>

        {/* Recent Incidents */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(15,23,42,.65)",
            backdropFilter: "blur(25px)",
            borderRadius: "22px",
            border: "1px solid rgba(255,255,255,.08)",
            padding: "30px",
          }}
        >
          <h2>🚨 Recent Incidents</h2>
          <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}>Incident</th>
                <th style={th}>Severity</th>
                <th style={th}>Status</th>
                <th style={th}>Confidence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={td}>Database Timeout</td>
                <td style={td}>🔴 Critical</td>
                <td style={td}>Open</td>
                <td style={td}>98%</td>
              </tr>
              <tr>
                <td style={td}>Payment API Failure</td>
                <td style={td}>🟠 High</td>
                <td style={td}>Resolved</td>
                <td style={td}>96%</td>
              </tr>
              <tr>
                <td style={td}>CPU Spike</td>
                <td style={td}>🟡 Medium</td>
                <td style={td}>Monitoring</td>
                <td style={td}>91%</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px" }}>
          <button onClick={() => navigate("/")} style={actionButton}>⬅ Home</button>
          <button onClick={() => navigate("/analysis")} style={actionButton}>Next ➜ Incident Analysis</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SUB COMPONENTS ---------------- */
function ResourceBar({ title, value, width, color }) {
  return (
    <div style={{ marginTop: "25px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <span>{title}</span>
        <span>{value}</span>
      </div>
      <div style={{ width: "100%", height: "14px", background: "#334155", borderRadius: "20px", overflow: "hidden" }}>
        <div style={{ width: width, height: "14px", background: color, borderRadius: "20px", transition: "1s" }} />
      </div>
    </div>
  );
}

function ServerCard({ server, status, color }) {
  return (
    <div
      style={{
        background: "rgba(15,23,42,.65)",
        backdropFilter: "blur(25px)",
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: "20px",
        padding: "25px",
        textAlign: "center",
        boxShadow: "0 12px 35px rgba(0,0,0,.35)",
      }}
    >
      <h3>{server}</h3>
      <h2 style={{ color: color, marginTop: "15px" }}>{status}</h2>
    </div>
  );
}

function Timeline({ time, text }) {
  return (
    <div style={{ display: "flex", gap: "20px", alignItems: "center", marginBottom: "20px" }}>
      <div style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#3b82f6", boxShadow: "0 0 15px #3b82f6" }} />
      <h4 style={{ width: "120px", color: "#60a5fa", margin: 0 }}>{time}</h4>
      <p style={{ margin: 0, color: "#cbd5e1" }}>{text}</p>
    </div>
  );
}

/* ---------------- STYLES ---------------- */
const actionButton = {
  padding: "15px",
  border: "none",
  borderRadius: "15px",
  cursor: "pointer",
  color: "white",
  fontWeight: "bold",
  fontSize: "16px",
  background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
  boxShadow: "0 8px 20px rgba(37,99,235,.35)",
};

const th = {
  padding: "15px",
  textAlign: "left",
  borderBottom: "1px solid #334155",
  color: "#60a5fa",
};

const td = {
  padding: "15px",
  borderBottom: "1px solid #334155",
  color: "#e2e8f0",
};

export default Dashboard;