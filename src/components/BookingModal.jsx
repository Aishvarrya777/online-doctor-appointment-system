import { useState } from "react";
import { slotList } from "../data/doctors";

function BookingModal({ doctor, appointments, onClose, onConfirm }) {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  // a slot is taken if this doctor already has a booking at that date and time
  const isTaken = (s) =>
    appointments.some((a) => a.doctorId === doctor.id && a.date === date && a.slot === s);

  function handleSubmit(e) {
    e.preventDefault();
    if (!slot) return;
    onConfirm({
      doctorId: doctor.id,
      doctor: doctor.name,
      hospital: doctor.hospital,
      date,
      slot,
      name,
      phone
    });
  }

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h3>Book with {doctor.name}</h3>
        <p>{doctor.speciality} | {doctor.hospital} | Fee ₹{doctor.fee}</p>

        <label>Date</label>
        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => { setDate(e.target.value); setSlot(""); }}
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

        <label>Patient Name</label>
        <input type="text" minLength="3" maxLength="50" value={name}
               onChange={(e) => setName(e.target.value)} required />

        <label>Phone</label>
        <input type="tel" pattern="[0-9]{10}" title="Enter a 10-digit number" value={phone}
               onChange={(e) => setPhone(e.target.value)} required />

        <div className="modal-actions">
          <button type="submit" disabled={!slot}>Confirm</button>
          <button type="button" className="ghost" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default BookingModal;
