import Sidebar from "../components/Sidebar";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";

function Reports() {
  const navigate = useNavigate();

  const report = {
    incident_id: "INC-101",
    timestamp: "2026-06-25 12:14:34",
    root_cause: "Database Connection Timeout",
    severity: "High",
    recommendation: "Restart Database Pool and Check Connections",
    action: "Restart Database Pool",
    prediction: "Server crash possible in 20 minutes",
    confidence: "96%",
    impact: "Application response time increased by 85%",
    recovery: "Estimated Recovery Time : 5 mins",
    aiScore: "98%",
  };

  /* ---------------- PDF ---------------- */
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("AegisAI Incident Report", 20, 20);

    doc.setFontSize(12);
    let y = 40;

    Object.entries(report).forEach(([key, value]) => {
      doc.text(
        `${key.replaceAll("_", " ").toUpperCase()} : ${value}`,
        20,
        y
      );
      y += 10;
    });

    doc.save("AegisAI_Report.pdf");
  };

  /* ---------------- TXT ---------------- */
  const downloadTXT = () => {
    const content = Object.entries(report)
      .map(
        ([k, v]) =>
          `${k.replaceAll("_", " ").toUpperCase()} : ${v}`
      )
      .join("\n");

    const blob = new Blob([content], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "AegisAI_Report.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  /* ---------------- Print ---------------- */
  const printReport = () => {
    window.print();
  };

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          minHeight: "100vh",
          padding: "40px",
          color: "white",
          background:
            "linear-gradient(135deg,#020617,#0f172a,#111827,#1e293b)",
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
              📄 AI Incident Reports
            </h1>

            <p
              style={{
                color: "#94a3b8",
              }}
            >
              AI Generated Enterprise Incident Report
            </p>
          </div>

          <div
            style={{
              background: "linear-gradient(90deg,#22c55e,#16a34a)",
              padding: "12px 25px",
              borderRadius: "30px",
              fontWeight: "bold",
            }}
          >
            ✔ Report Ready
          </div>
        </div>

        {/* KPI Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "35px",
          }}
        >
          <Card
            title="Severity"
            value={report.severity}
            color="#ef4444"
          />

          <Card
            title="AI Confidence"
            value={report.confidence}
            color="#22c55e"
          />

          <Card
            title="Recovery"
            value="5 mins"
            color="#3b82f6"
          />

          <Card
            title="Prediction"
            value="20 mins"
            color="#f59e0b"
          />
        </div>

        {/* Download Buttons */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            marginTop: "35px",
          }}
        >
          <button
            onClick={downloadPDF}
            style={primaryBtn}
          >
            ⬇ Download PDF
          </button>

          <button
            onClick={downloadTXT}
            style={secondaryBtn}
          >
            📄 Download TXT
          </button>

          <button
            onClick={printReport}
            style={secondaryBtn}
          >
            🖨 Print Report
          </button>

          <button
            onClick={() => navigate("/copilot")}
            style={nextBtn}
          >
            Next ➜
          </button>
        </div>

        {/* Incident Details */}
        <div
          style={{
            marginTop: "35px",
            background: "rgba(30,41,59,0.55)",
            backdropFilter: "blur(20px)",
            padding: "30px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 0 20px rgba(59,130,246,0.20)",
          }}
        >
          <h2>🚨 Incident Details</h2>

          <table
            style={{
              width: "100%",
              marginTop: "20px",
              borderCollapse: "collapse",
            }}
          >
            <tbody>
              <Row title="Incident ID" value={report.incident_id} />
              <Row title="Timestamp" value={report.timestamp} />
              <Row title="Root Cause" value={report.root_cause} />
              <Row title="Severity" value={report.severity} />
              <Row title="Recommendation" value={report.recommendation} />
              <Row title="Healing Action" value={report.action} />
              <Row title="Prediction" value={report.prediction} />
              <Row title="Impact" value={report.impact} />
              <Row title="Recovery" value={report.recovery} />
              <Row title="AI Confidence" value={report.confidence} />
            </tbody>
          </table>
        </div>

        {/* Root Cause & Recommendation */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
            gap: "25px",
            marginTop: "35px",
          }}
        >
          <GlassCard title="🧠 Root Cause Analysis">
            <p
              style={{
                color: "#cbd5e1",
                lineHeight: "28px",
              }}
            >
              AI detected abnormal database latency due to
              exhausted connection pools. CPU utilization
              crossed 95% causing delayed responses across
              multiple application services.
            </p>
          </GlassCard>

          <GlassCard title="🤖 AI Recommendation">
            <ul
              style={{
                lineHeight: "35px",
                color: "#cbd5e1",
              }}
            >
              <li>Restart Database Pool</li>
              <li>Increase Connection Pool Size</li>
              <li>Optimize Slow SQL Queries</li>
              <li>Enable Auto Scaling</li>
              <li>Monitor CPU Every 30 Seconds</li>
            </ul>
          </GlassCard>
        </div>

        {/* Incident Timeline */}
        <GlassCard title="📊 Incident Timeline">
          <div
            style={{
              marginTop: "20px",
            }}
          >
            <Timeline
              time="12:00 PM"
              text="CPU Usage Increased"
              color="#22c55e"
            />

            <Timeline
              time="12:05 PM"
              text="Database Delay Detected"
              color="#facc15"
            />

            <Timeline
              time="12:10 PM"
              text="Connection Pool Exhausted"
              color="#fb923c"
            />

            <Timeline
              time="12:14 PM"
              text="AI Generated Critical Alert"
              color="#ef4444"
            />

            <Timeline
              time="12:15 PM"
              text="Healing Recommendation Generated"
              color="#3b82f6"
            />
          </div>
        </GlassCard>

        {/* AI Executive Summary */}
        <GlassCard title="📑 AI Executive Summary">
          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "30px",
              fontSize: "16px",
            }}
          >
            Based on AI-driven incident correlation, anomaly
            detection and historical infrastructure analysis,
            the primary failure originated from database
            connection pool exhaustion caused by sustained CPU
            spikes. Immediate remediation is recommended to
            prevent complete production outage. The AI engine
            estimates a 96% confidence that proactive healing
            will prevent customer impact.
          </p>
        </GlassCard>

        {/* AI Risk Score */}
        <GlassCard title="📊 AI Risk Assessment">
          <div
            style={{
              marginTop: "25px",
            }}
          >
            <Progress
              title="Overall Risk"
              value={92}
              color="#ef4444"
            />

            <Progress
              title="Database Health"
              value={81}
              color="#f59e0b"
            />

            <Progress
              title="Application Stability"
              value={74}
              color="#3b82f6"
            />

            <Progress
              title="Infrastructure Health"
              value={95}
              color="#22c55e"
            />
          </div>
        </GlassCard>

        {/* Future Prediction */}
        <GlassCard title="🔮 Future Prediction">
          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "30px",
            }}
          >
            AI predicts that if no corrective action is taken,
            production services may become unavailable within
            the next 20 minutes. Automatic healing is expected
            to reduce downtime by nearly 80%.
          </p>
        </GlassCard>

        {/* Navigation */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "40px",
          }}
        >
          <button
            onClick={() => navigate("/predictions")}
            style={secondaryBtn}
          >
            ⬅ Previous
          </button>

          <button
            onClick={() => navigate("/copilot")}
            style={nextBtn}
          >
            Next ➜
          </button>
        </div>

      </div>
    </div>
  );
}

/* ---------------- CARD ---------------- */
function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: "rgba(30,41,59,0.6)",
        backdropFilter: "blur(20px)",
        borderRadius: "20px",
        padding: "25px",
        borderLeft: `5px solid ${color}`,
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

      <h1
        style={{
          color,
          margin: 0,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

/* ---------------- GLASS CARD ---------------- */
function GlassCard({ title, children }) {
  return (
    <div
      style={{
        marginTop: "30px",
        background: "rgba(30,41,59,0.55)",
        backdropFilter: "blur(20px)",
        padding: "30px",
        borderRadius: "20px",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <h2>{title}</h2>
      {children}
    </div>
  );
}

/* ---------------- TABLE ROW ---------------- */
function Row({ title, value }) {
  return (
    <tr>
      <td
        style={{
          padding: "15px",
          width: "240px",
          fontWeight: "bold",
          borderBottom: "1px solid #334155",
        }}
      >
        {title}
      </td>

      <td
        style={{
          padding: "15px",
          borderBottom: "1px solid #334155",
        }}
      >
        {value}
      </td>
    </tr>
  );
}

/* ---------------- TIMELINE ---------------- */
function Timeline({ time, text, color }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          width: "16px",
          height: "16px",
          borderRadius: "50%",
          background: color,
          marginRight: "18px",
          boxShadow: `0 0 15px ${color}`,
        }}
      />

      <div>
        <strong style={{ color }}>
          {time}
        </strong>

        <p
          style={{
            margin: "4px 0",
            color: "#cbd5e1",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

/* ---------------- PROGRESS ---------------- */
function Progress({ title, value, color }) {
  return (
    <div
      style={{
        marginBottom: "22px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
        }}
      >
        <span>{title}</span>
        <span>{value}%</span>
      </div>

      <div
        style={{
          width: "100%",
          height: "10px",
          background: "#334155",
          borderRadius: "20px",
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: "10px",
            background: color,
            borderRadius: "20px",
            transition: "1s",
          }}
        />
      </div>
    </div>
  );
}

/* ---------------- BUTTONS ---------------- */
const primaryBtn = {
  padding: "14px 30px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const secondaryBtn = {
  padding: "14px 30px",
  background: "#334155",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const nextBtn = {
  padding: "14px 35px",
  background: "#22c55e",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Reports;