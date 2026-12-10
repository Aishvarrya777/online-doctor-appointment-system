import { useState } from "react";
import { slotList } from "../data/doctors";

function calculateAge(dobString) {
  if (!dobString) return "";
  const birth = new Date(`${dobString}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age >= 0 ? age : "";
}

function BookingModal({ doctor, appointments, onClose, onConfirm }) {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");

  const age = calculateAge(dob);

  const isTaken = (s) =>
    appointments.some(
      (a) => a.doctorId === doctor.id && a.date === date && a.slot === s
    );

  function handleSubmit(e) {
    e.preventDefault();
    if (!slot) return;
    onConfirm({
      doctorId: doctor.id,
      doctor: doctor.name,
      hospital: doctor.hospital,
      date,
      slot,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      gender,
      dob,
      age,
    });
  }

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h3>Book with {doctor.name}</h3>
        <p>
          {doctor.speciality} | {doctor.hospital} | Fee ₹{doctor.fee}
        </p>

        <div className="form-divider">
          <span>Appointment details</span>
        </div>
        <label htmlFor="date">Appointment date</label>
        <input
          type="date"
          id="date"
          min={today}
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setSlot("");
          }}
          required
        />

        <label>Slot</label>
        <div className="slots">
          {slotList.map((s) => (
            <button
              type="button"
              key={s}
              disabled={isTaken(s)}
              className={slot === s ? "slot active" : "slot"}
              onClick={() => setSlot(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="form-divider">
          <span>Patient details</span>
        </div>
        <div className="patient-fields">
          <div className="field">
            <label htmlFor="pname">Full name</label>
            <input
              type="text"
              id="pname"
              minLength="3"
              maxLength="50"
              autoComplete="name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="phone">Mobile number</label>
            <input
              type="tel"
              id="phone"
              inputMode="numeric"
              pattern="[0-9]{10}"
              title="Enter a 10-digit number"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="pemail">Email address</label>
            <input
              type="email"
              id="pemail"
              maxLength="254"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="pgender">Gender</label>
            <select
              id="pgender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="">Select gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="dob">Date of birth</label>
            <input
              type="date"
              id="dob"
              max={today}
              autoComplete="bday"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              placeholder="Calculated from DOB"
              value={age}
              readOnly
              aria-describedby="age-hint"
            />
            <small id="age-hint" className="field-hint">
              Calculated from your date of birth
            </small>
          </div>
        </div>

        <div className="modal-actions">
          <button type="submit" disabled={!slot}>
            Confirm
          </button>
          <button type="button" className="ghost" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingModal;