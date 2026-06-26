function IncidentTable() {
  const incidents = [
    {
      id: 1,
      issue: "Database Timeout",
      severity: "High",
    },
    {
      id: 2,
      issue: "Payment API Failure",
      severity: "Critical",
    },
    {
      id: 3,
      issue: "CPU Spike",
      severity: "Medium",
    },
  ];

  return (
    <table
      style={{
        width: "100%",
        color: "white",
      }}
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>Issue</th>
          <th>Severity</th>
        </tr>
      </thead>

      <tbody>
        {incidents.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.issue}</td>
            <td>{item.severity}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default IncidentTable;