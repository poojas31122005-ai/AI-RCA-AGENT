function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "rgba(30,41,59,0.6)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",

        border: "1px solid rgba(255,255,255,0.08)",

        boxShadow: "0 8px 32px rgba(0,0,0,0.25)",

        padding: "25px",

        borderRadius: "20px",

        width: "220px",

        color: "white",

        transition: "0.3s",
      }}
    >
      <h3
        style={{
          margin: 0,
          color: "#cbd5e1",
          fontSize: "15px",
          fontWeight: "500",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          marginTop: "15px",
          marginBottom: "0px",
          fontSize: "38px",
          fontWeight: "bold",
          color: "#ffffff",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatCard;