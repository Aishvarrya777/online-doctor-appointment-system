function DoctorCard({ doctor, onBook }) {
  const initial = doctor.name.replace(/^Dr\.\s*/i, "").trim()[0] || doctor.name[0];

  return (
    <article className="doctor-card">
      {doctor.portrait ? (
        <img
          className="avatar profile-portrait"
          src={doctor.portrait}
          alt={doctor.name}
        />
      ) : (
        <div className="avatar">{initial}</div>
      )}
      <h3>{doctor.name}</h3>
      <p className="spec">{doctor.speciality}</p>
      <p>
        {doctor.experience}+ Years | {doctor.degree}
      </p>
      <p className="hospital">{doctor.hospital}</p>
      <p>{doctor.languages}</p>
      {doctor.sunday && <span className="badge">Available on Sunday</span>}
      <div className="card-footer">
        <div className="fee">
          Fee
          <strong>₹{doctor.fee}</strong>
        </div>
        <button data-book onClick={() => onBook(doctor)}>
          Book Appointment
        </button>
      </div>
    </article>
  );
}

export default DoctorCard;