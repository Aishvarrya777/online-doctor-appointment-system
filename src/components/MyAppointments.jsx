function MyAppointments({ appointments, onCancel }) {
  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Doctor</th>
            <th>Hospital</th>
            <th>Date</th>
            <th>Slot</th>
            <th>Patient details</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length === 0 ? (
            <tr className="empty-row">
              <td colSpan="7">No appointments yet.</td>
            </tr>
          ) : (
            appointments.map((a) => (
              <tr key={a.id}>
                <td>AP{a.id}</td>
                <td>{a.doctor}</td>
                <td>{a.hospital}</td>
                <td>{a.date}</td>
                <td>{a.slot}</td>
                <td>
                  <div className="patient-cell">
                    <strong>{a.name}</strong>
                    <span>
                      {a.phone}
                      {a.email ? ` · ${a.email}` : ""}
                    </span>
                    <small>
                      {a.gender || ""}
                      {a.age !== "" && a.age !== undefined
                        ? `${a.gender ? " · " : ""}${a.age} yrs`
                        : ""}
                    </small>
                  </div>
                </td>
                <td>
                  <button className="ghost" onClick={() => onCancel(a.id)}>
                    Cancel
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MyAppointments;