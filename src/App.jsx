import { useState, useEffect } from "react";
import doctors from "./data/doctors";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DoctorCard from "./components/DoctorCard";
import BookingModal from "./components/BookingModal";
import MyAppointments from "./components/MyAppointments";

function App() {
  const [search, setSearch] = useState("");
  const [speciality, setSpeciality] = useState("all");
  const [gender, setGender] = useState("all");
  const [sundayOnly, setSundayOnly] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState("");
  const [appointments, setAppointments] = useState(
    () => JSON.parse(localStorage.getItem("appointments") || "[]")
  );

  // save appointments so they survive a page refresh
  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  }

  const specialities = [...new Set(doctors.map((d) => d.speciality))];

  // apply all filters together
  const filtered = doctors.filter((d) =>
    (d.name + d.speciality).toLowerCase().includes(search.toLowerCase()) &&
    (speciality === "all" || d.speciality === speciality) &&
    (gender === "all" || d.gender === gender) &&
    (!sundayOnly || d.sunday)
  );

  function handleConfirm(details) {
    setAppointments([...appointments, { id: Date.now() % 100000, ...details }]);
    setSelected(null);
    showToast("Appointment confirmed with " + details.doctor);
  }

  function handleCancel(id) {
    setAppointments(appointments.filter((a) => a.id !== id));
    showToast("Appointment cancelled");
  }

  return (
    <div id="top">
      <Navbar />
      <Hero />

      <section id="doctors" className="section">
        <h2>Meet Our Doctors</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search doctor or speciality"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={speciality} onChange={(e) => setSpeciality(e.target.value)}>
            <option value="all">All Specialities</option>
            {specialities.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="all">Any Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <label className="check">
            <input
              type="checkbox"
              checked={sundayOnly}
              onChange={(e) => setSundayOnly(e.target.checked)}
            />
            Available on Sunday
          </label>
        </div>

        <p>Total Doctors: {filtered.length}</p>

        <div className="doctor-grid">
          {filtered.length === 0 ? (
            <p>No doctors found.</p>
          ) : (
            filtered.map((d) => (
              <DoctorCard key={d.id} doctor={d} onBook={setSelected} />
            ))
          )}
        </div>
      </section>

      <section id="appointments" className="section">
        <h2>My Appointments</h2>
        <MyAppointments appointments={appointments} onCancel={handleCancel} />
      </section>

      <footer className="footer">
        <p>&copy; 2026 CareConnect. All rights reserved.</p>
      </footer>

      {selected && (
        <BookingModal
          doctor={selected}
          appointments={appointments}
          onClose={() => setSelected(null)}
          onConfirm={handleConfirm}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
