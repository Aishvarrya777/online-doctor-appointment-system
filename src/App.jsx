import { useState, useEffect, useRef } from "react";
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
  const toastTimer = useRef(null);
  const [appointments, setAppointments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("appointments") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  function showToast(message) {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(""), 3000);
  }

  const specialities = [...new Set(doctors.map((d) => d.speciality))];

  const filtered = doctors.filter(
    (d) =>
      (d.name + d.speciality).toLowerCase().includes(search.toLowerCase()) &&
      (speciality === "all" || d.speciality === speciality) &&
      (gender === "all" || d.gender === gender) &&
      (!sundayOnly || d.sunday)
  );

  function handleConfirm(details) {
    setAppointments((prev) => [
      ...prev,
      { id: Date.now() % 100000, ...details },
    ]);
    setSelected(null);
    showToast("Appointment confirmed with " + details.doctor);
  }

  function handleCancel(id) {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    showToast("Appointment cancelled");
  }

  return (
    <div id="top">
      <Navbar />
      <Hero />

      <section id="doctors">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Our specialists</span>
            <h2>Meet our doctors</h2>
          </div>
          <p id="count">Total Doctors: {filtered.length}</p>
        </div>

        <div className="filters">
          <div className="search-field">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search doctor or speciality"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
          >
            <option value="all">All Specialities</option>
            {specialities.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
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

      <section id="appointments">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Your schedule</span>
            <h2>My appointments</h2>
          </div>
        </div>
        <MyAppointments appointments={appointments} onCancel={handleCancel} />
      </section>

      <footer>
        <a href="#top" className="footer-brand">
          <span className="logo-mark">+</span>CareConnect
        </a>
        <p>Thoughtful care, simply booked.</p>
        <p>&copy; 2026 CareConnect</p>
      </footer>

      {selected && (
        <BookingModal
          doctor={selected}
          appointments={appointments}
          onClose={() => setSelected(null)}
          onConfirm={handleConfirm}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;