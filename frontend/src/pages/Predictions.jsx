import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Predictions() {
  const navigate = useNavigate();

  const [time, setTime] = useState(
    new Date().toLocaleTimeString()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const cpu = 92;
  const memory = 84;
  const disk = 71;
  const network = 97;

  const risk = 92;
  const confidence = 96;

  return (
    <div
      style={{
        display: "flex",
        background: "linear-gradient(135deg,#020617,#0f172a,#111827,#1e293b)",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "42px",
                margin: 0,
              }}
            >
              🤖 AI Predictions Center
            </h1>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "10px",
              }}
            >
              Intelligent Failure Prediction Dashboard
            </p>
          </div>

          <div
            style={{
              background: "rgba(30,41,59,0.7)",
              padding: "18px 30px",
              borderRadius: "20px",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 0 25px rgba(34,197,94,0.25)",
            }}
          >
            <h3
              style={{
                margin: 0,
                color: "#22c55e",
              }}
            >
              🟢 AI Engine Running
            </h3>

            <p
              style={{
                marginTop: "8px",
              }}
            >
              {time}
            </p>
          </div>
        </div>

        {/* KPI Cards */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "35px",
          }}
        >
          <Card
            title="CPU Failure"
            value={`${cpu}%`}
            color="#ef4444"
          />

          <Card
            title="Memory Usage"
            value={`${memory}%`}
            color="#f59e0b"
          />

          <Card
            title="Disk Usage"
            value={`${disk}%`}
            color="#3b82f6"
          />

          <Card
            title="Network"
            value={`${network}%`}
            color="#22c55e"
          />
        </div>

        {/* Gauge */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.6)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2>⚠️ Overall AI Risk Score</h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "60px",
              marginTop: "30px",
              flexWrap: "wrap",
            }}
          >
            <Gauge value={risk} />

            <div>
              <h1
                style={{
                  fontSize: "65px",
                  color: "#ef4444",
                  margin: 0,
                }}
              >
                {risk}%
              </h1>

              <p
                style={{
                  color: "#cbd5e1",
                  fontSize: "18px",
                }}
              >
                Critical Risk Level
              </p>

              <div
                style={{
                  width: "350px",
                  height: "14px",
                  background: "#334155",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${risk}%`,
                    height: "14px",
                    background: "linear-gradient(90deg,#dc2626,#ef4444)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendation */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.6)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 0 20px rgba(34,197,94,0.25)",
          }}
        >
          <h2>🤖 AI Recommendation</h2>

          <p
            style={{
              color: "#cbd5e1",
              fontSize: "17px",
              lineHeight: "30px",
            }}
          >
            The AI engine predicts a high probability of Database Timeout
            within the next 20 minutes due to continuous CPU spikes and
            exhausted connection pools. Immediate horizontal scaling,
            restarting the database connection pool, and enabling
            auto-healing are strongly recommended to avoid service outage.
          </p>
        </div>

        {/* Live Resource Usage */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.6)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2>📊 Live Resource Usage</h2>

          <div style={{ marginTop: "25px" }}>
            <Progress
              title="CPU Usage"
              value={cpu}
              color="#ef4444"
            />

            <Progress
              title="Memory Usage"
              value={memory}
              color="#f59e0b"
            />

            <Progress
              title="Disk Usage"
              value={disk}
              color="#3b82f6"
            />

            <Progress
              title="Network Traffic"
              value={network}
              color="#22c55e"
            />
          </div>
        </div>

        {/* AI Prediction Summary */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "35px",
          }}
        >
          <Card
            title="Expected Downtime"
            value="20 Min"
            color="#f97316"
          />

          <Card
            title="Confidence Score"
            value={`${confidence}%`}
            color="#22c55e"
          />

          <Card
            title="Incident Probability"
            value="Very High"
            color="#ef4444"
          />

          <Card
            title="Auto Healing"
            value="Ready"
            color="#3b82f6"
          />
        </div>

        {/* System Health */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.6)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2>🖥️ System Health Overview</h2>

          <div
            style={{
              display: "flex",
              gap: "25px",
              flexWrap: "wrap",
              marginTop: "25px",
            }}
          >
            <Card
              title="Database"
              value="🟢 Healthy"
              color="#22c55e"
            />

            <Card
              title="Application"
              value="🟡 Warning"
              color="#f59e0b"
            />

            <Card
              title="API Gateway"
              value="🟢 Online"
              color="#3b82f6"
            />

            <Card
              title="Server Cluster"
              value="🔴 Critical"
              color="#ef4444"
            />
          </div>
        </div>

        {/* Future Incident Forecast */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.6)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2>📅 Future Incident Forecast</h2>

          <table
            style={{
              width: "100%",
              marginTop: "25px",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th style={th}>Time</th>
                <th style={th}>Predicted Incident</th>
                <th style={th}>Confidence</th>
                <th style={th}>Severity</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td style={td}>10 Minutes</td>
                <td style={td}>CPU exceeds 98%</td>
                <td style={td}>95%</td>
                <td style={{ ...td, color: "#facc15" }}>
                  Medium
                </td>
              </tr>

              <tr>
                <td style={td}>20 Minutes</td>
                <td style={td}>Database Timeout</td>
                <td style={td}>97%</td>
                <td style={{ ...td, color: "#fb923c" }}>
                  High
                </td>
              </tr>

              <tr>
                <td style={td}>30 Minutes</td>
                <td style={td}>Server Crash</td>
                <td style={td}>99%</td>
                <td style={{ ...td, color: "#ef4444" }}>
                  Critical
                </td>
              </tr>

              <tr>
                <td style={td}>45 Minutes</td>
                <td style={td}>Application Failure</td>
                <td style={td}>94%</td>
                <td style={{ ...td, color: "#dc2626" }}>
                  Critical
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* AI Timeline */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.6)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2>🚀 AI Prediction Timeline</h2>

          <div style={{ marginTop: "25px" }}>
            <Timeline
              time="Now"
              text="AI detected abnormal CPU spike."
              color="#22c55e"
            />

            <Timeline
              time="+10 Min"
              text="CPU utilization reaches 98%."
              color="#facc15"
            />

            <Timeline
              time="+20 Min"
              text="Database connection pool exhausted."
              color="#fb923c"
            />

            <Timeline
              time="+30 Min"
              text="Database timeout expected."
              color="#ef4444"
            />

            <Timeline
              time="+45 Min"
              text="Potential service outage."
              color="#dc2626"
            />
          </div>
        </div>

        {/* AI Decision */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.6)",
            backdropFilter: "blur(20px)",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 0 25px rgba(34,197,94,0.25)",
          }}
        >
          <h2>🧠 AI Decision</h2>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "30px",
              fontSize: "17px",
            }}
          >
            Based on historical incidents, machine learning analysis,
            CPU utilization trend, memory consumption and live server
            telemetry, the AI engine recommends immediate scaling,
            restarting the database pool, enabling self-healing,
            and notifying the DevOps team before service disruption
            occurs.
          </p>
        </div>

        {/* Navigation */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "40px",
          }}
        >
          <button
            onClick={() => navigate("/analysis")}
            style={buttonStyle}
          >
            ⬅ Previous
          </button>

          <button
            onClick={() => navigate("/reports")}
            style={nextButton}
          >
            Next ➜
          </button>
        </div>

      </div>
    </div>
  );
}

/* ---------- Card Component ---------- */
function Card({ title, value, color }) {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "220px",
        background: "rgba(30,41,59,0.6)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "20px",
        padding: "25px",
        boxShadow: `0 0 20px ${color}40`,
        transition: "0.3s",
      }}
    >
      <h3
        style={{
          color: "#cbd5e1",
          marginBottom: "15px",
          fontWeight: "500",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          margin: 0,
          color: color,
          fontSize: "42px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

/* ---------- Gauge Component ---------- */
function Gauge({ value }) {
  return (
    <div
      style={{
        width: "220px",
        height: "220px",
        borderRadius: "50%",
        background: `conic-gradient(
          #ef4444 ${value * 3.6}deg,
          #334155 0deg
        )`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 0 35px rgba(239,68,68,0.35)",
      }}
    >
      <div
        style={{
          width: "160px",
          height: "160px",
          borderRadius: "50%",
          background: "#0f172a",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <h1
          style={{
            margin: 0,
            color: "#ef4444",
            fontSize: "48px",
          }}
        >
          {value}%
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginTop: "10px",
          }}
        >
          Risk
        </p>
      </div>
    </div>
  );
}

/* ---------- Progress Component ---------- */
function Progress({ title, value, color }) {
  return (
    <div
      style={{
        marginBottom: "25px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <span>{title}</span>
        <span>{value}%</span>
      </div>

      <div
        style={{
          width: "100%",
          height: "12px",
          background: "#334155",
          borderRadius: "20px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: "12px",
            background: color,
            borderRadius: "20px",
            transition: "1s",
          }}
        />
      </div>
    </div>
  );
}

/* ---------- Timeline Component ---------- */
function Timeline({ time, text, color }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "22px",
      }}
    >
      <div
        style={{
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: color,
          marginRight: "20px",
          boxShadow: `0 0 15px ${color}`,
        }}
      />

      <div>
        <h4
          style={{
            margin: 0,
            color: color,
          }}
        >
          {time}
        </h4>

        <p
          style={{
            margin: "6px 0",
            color: "#cbd5e1",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

/* ---------- Table Styles ---------- */
const th = {
  padding: "15px",
  textAlign: "left",
  borderBottom: "1px solid #334155",
  color: "#cbd5e1",
};

const td = {
  padding: "15px",
  borderBottom: "1px solid #334155",
};

/* ---------- Buttons ---------- */
const buttonStyle = {
  padding: "14px 28px",
  background: "#334155",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px",
};

const nextButton = {
  padding: "14px 35px",
  background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px",
  boxShadow: "0 0 20px rgba(37,99,235,0.45)",
};

export default Predictions;