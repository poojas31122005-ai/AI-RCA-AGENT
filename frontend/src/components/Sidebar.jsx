import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "rgba(15,23,42,0.75)",
        backdropFilter: "blur(25px)",
        WebkitBackdropFilter: "blur(25px)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        color: "white",
        padding: "25px",
        boxShadow: "0 0 30px rgba(59,130,246,0.15)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#60a5fa",
        }}
      >
        🛡️ AegisAI
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <Link style={linkStyle} to="/">
          📊 Dashboard
        </Link>

        <Link style={linkStyle} to="/analysis">
          🚨 Incident Analysis
        </Link>

        <Link style={linkStyle} to="/predictions">
          🤖 Predictions
        </Link>

        <Link style={linkStyle} to="/reports">
          📄 Reports
        </Link>

        <Link style={linkStyle} to="/copilot">
          🧠 AI Copilot
        </Link>
      </div>

      <div
        style={{
          marginTop: "50px",
          padding: "15px",
          borderRadius: "15px",
          background: "rgba(34,197,94,0.15)",
          textAlign: "center",
        }}
      >
        🟢 System Online
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "12px",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.05)",
};

export default Sidebar;