function MyAppointments({ appointments, onCancel }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Doctor</th><th>Hospital</th><th>Date</th>
          <th>Slot</th><th>Patient</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        {appointments.length === 0 ? (
          <tr><td colSpan="7">No appointments yet.</td></tr>
        ) : (
          appointments.map((a) => (
            <tr key={a.id}>
              <td>AP{a.id}</td>
              <td>{a.doctor}</td>
              <td>{a.hospital}</td>
              <td>{a.date}</td>
              <td>{a.slot}</td>
              <td>{a.name}</td>
              <td><button className="ghost" onClick={() => onCancel(a.id)}>Cancel</button></td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default MyAppointments;
