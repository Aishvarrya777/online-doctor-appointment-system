function DoctorCard({ doctor, onBook }) {
  return (
    <article className="doctor-card">
      <div className="avatar">{doctor.name.split(" ")[1][0]}</div>
      <h3>{doctor.name}</h3>
      <p className="spec">{doctor.speciality}</p>
      <p>{doctor.experience}+ Years | {doctor.degree}</p>
      <p>{doctor.hospital}</p>
      <p>{doctor.languages}</p>
      <p>Fee: ₹{doctor.fee}</p>
      {doctor.sunday && <span className="badge">Available on Sunday</span>}
      <br />
      <button onClick={() => onBook(doctor)}>Book Appointment</button>
    </article>
  );
}

export default DoctorCard;
