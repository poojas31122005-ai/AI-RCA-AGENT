import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Analysis() {
  const navigate = useNavigate();

  const [logs, setLogs] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalysis = async () => {
    if (!logs.trim()) {
      alert("Please paste system logs.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/analyze",
        {
          logs,
        }
      );

      setResult(response.data);

      setTimeout(() => {
        navigate("/predictions");
      }, 2500);

    } catch (error) {
      console.log(error);
      alert("Analysis Failed");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        display: "flex",
        background: "linear-gradient(135deg,#020617,#0f172a,#111827)",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
          color: "white",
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
                fontSize: "38px",
                marginBottom: "8px",
              }}
            >
              🔍 Incident Analysis
            </h1>

            <p
              style={{
                color: "#94a3b8",
              }}
            >
              AI Powered Root Cause Investigation Engine
            </p>
          </div>

          <div
            style={{
              background: "linear-gradient(90deg,#22c55e,#16a34a)",
              padding: "12px 25px",
              borderRadius: "25px",
              fontWeight: "bold",
            }}
          >
            🟢 Analyzer Ready
          </div>
        </div>

        {/* Workflow */}
        <div
          style={{
            display: "flex",
            marginTop: "35px",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <Step active title="Analysis" />
          <Step title="Prediction" />
          <Step title="Reports" />
          <Step title="Copilot" />
        </div>

        {/* Log Box */}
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
          <h2>📄 Paste Incident Logs</h2>

          <textarea
            rows="12"
            value={logs}
            placeholder="Paste system logs here..."
            onChange={(e) => setLogs(e.target.value)}
            style={{
              width: "100%",
              marginTop: "20px",
              padding: "20px",
              background: "#0f172a",
              color: "white",
              border: "1px solid #334155",
              borderRadius: "15px",
              fontSize: "15px",
              resize: "vertical",
            }}
          />

          <button
            onClick={handleAnalysis}
            disabled={loading}
            style={{
              marginTop: "25px",
              padding: "14px 35px",
              background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            {loading ? "⏳ AI Analyzing..." : "🚀 Start Analysis"}
          </button>
        </div>

        {/* Loading Section */}
        {loading && (
          <div
            style={{
              marginTop: "35px",
              background: "rgba(30,41,59,0.6)",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h2>🤖 AI Engine Working...</h2>

            <div
              style={{
                marginTop: "20px",
                height: "12px",
                background: "#334155",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "12px",
                  background: "linear-gradient(90deg,#3b82f6,#22c55e)",
                  animation: "loading 2s linear infinite",
                }}
              />
            </div>

            <p
              style={{
                marginTop: "15px",
                color: "#cbd5e1",
              }}
            >
              Detecting root cause...
            </p>
          </div>
        )}

        {/* Analysis Result Section */}
        {result && (
          <>
            <div
              style={{
                marginTop: "35px",
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
              }}
            >
              <InfoCard
                title="🧠 Root Cause"
                value={result.analysis?.root_cause}
                color="#ef4444"
              />

              <InfoCard
                title="⚠ Severity"
                value={result.analysis?.severity}
                color="#f97316"
              />

              <InfoCard
                title="📈 Prediction"
                value={result.prediction?.prediction}
                color="#22c55e"
              />

              <InfoCard
                title="📊 Status"
                value={result.prediction?.status}
                color="#3b82f6"
              />
            </div>

            {/* Recommendation */}
            <div
              style={{
                marginTop: "30px",
                background: "rgba(30,41,59,0.6)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "25px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h2>🤖 AI Recommendation</h2>
              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "30px",
                  fontSize: "16px",
                }}
              >
                {result.analysis?.recommendation}
              </p>
            </div>

            {/* Healing */}
            <div
              style={{
                marginTop: "30px",
                background: "rgba(30,41,59,0.6)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "25px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h2>🛠 Self Healing Action</h2>
              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "28px",
                }}
              >
                {result.healing?.action}
              </p>
            </div>

            {/* Incident Details */}
            <div
              style={{
                marginTop: "30px",
                background: "rgba(30,41,59,0.6)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                padding: "25px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h2>📑 Incident Information</h2>

              <table
                style={{
                  width: "100%",
                  marginTop: "20px",
                  borderCollapse: "collapse",
                }}
              >
                <tbody>
                  <tr>
                    <td style={td}>Incident ID</td>
                    <td style={td}>{result.report?.incident_id}</td>
                  </tr>

                  <tr>
                    <td style={td}>Timestamp</td>
                    <td style={td}>{result.report?.timestamp}</td>
                  </tr>

                  <tr>
                    <td style={td}>Prediction</td>
                    <td style={td}>{result.prediction?.prediction}</td>
                  </tr>

                  <tr>
                    <td style={td}>Healing</td>
                    <td style={td}>{result.healing?.action}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Navigation */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "40px",
              }}
            >
              <button onClick={() => navigate("/")} style={buttonStyle}>
                ← Dashboard
              </button>

              <button onClick={() => navigate("/predictions")} style={nextButton}>
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Workflow Step ---------- */
function Step({ title, active }) {
  return (
    <div
      style={{
        padding: "12px 25px",
        borderRadius: "25px",
        background: active
          ? "linear-gradient(90deg,#2563eb,#1d4ed8)"
          : "rgba(30,41,59,0.6)",
        color: "white",
        fontWeight: "bold",
        border: active ? "none" : "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {active ? "🟢" : "⚪"} {title}
    </div>
  );
}

/* ---------- Result Card ---------- */
function InfoCard({ title, value, color }) {
  return (
    <div
      style={{
        flex: 1,
        minWidth: "240px",
        background: "rgba(30,41,59,0.6)",
        backdropFilter: "blur(20px)",
        borderRadius: "20px",
        padding: "25px",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: `0 0 20px ${color}33`,
      }}
    >
      <h3
        style={{
          color: "#cbd5e1",
          marginBottom: "15px",
        }}
      >
        {title}
      </h3>

      <h2
        style={{
          color: color,
          lineHeight: "35px",
        }}
      >
        {value || "N/A"}
      </h2>
    </div>
  );
}

/* ---------- Styles ---------- */
const td = {
  padding: "15px",
  borderBottom: "1px solid #334155",
  color: "white",
};

const buttonStyle = {
  padding: "14px 28px",
  background: "#475569",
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
  boxShadow: "0 0 20px rgba(37,99,235,0.4)",
};

export default Analysis;