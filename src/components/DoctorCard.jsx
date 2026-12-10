// Flat cartoon SVG avatars inspired by the reference illustrations, with unique details per doctor
function DoctorAvatar({ doctor }) {
  const isFemale = doctor.gender === "Female";

  const avatars = {
    1: (
      // Dr. Arjun Rao: Male, General Surgery — surgical cap, glasses, stethoscope, teal coat
      <svg viewBox="0 0 120 120" className="doctor-illustration male" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#e6f2ef" />
        <g className="subtle-float">
          <path d="M24 108 C24 80, 96 80, 96 108 Z" fill="#173a35" />
          <path d="M41 81 L60 104 L79 81 Z" fill="#eaf3f0" />
          <path d="M28 84 C38 80, 48 95, 48 108 L20 108 Z" fill="#ffffff" />
          <path d="M92 84 C82 80, 72 95, 72 108 L100 108 Z" fill="#ffffff" />
          <path d="M43 72 Q50 96, 60 96 Q70 96, 77 72" fill="none" stroke="#3f5851" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="96" r="4.5" fill="#ff6b4a" />
          <rect x="52" y="65" width="16" height="16" fill="#cf926e" />
          <circle cx="37" cy="56" r="4" fill="#cf926e" />
          <circle cx="83" cy="56" r="4" fill="#cf926e" />
          <circle cx="60" cy="56" r="22" fill="#cf926e" />
          <rect x="44" y="52" width="12" height="8" rx="2" fill="none" stroke="#173a35" strokeWidth="2" />
          <rect x="64" y="52" width="12" height="8" rx="2" fill="none" stroke="#173a35" strokeWidth="2" />
          <line x1="56" y1="56" x2="64" y2="56" stroke="#173a35" strokeWidth="2" />
          <circle cx="50" cy="56" r="1.6" fill="#17221f" />
          <circle cx="70" cy="56" r="1.6" fill="#17221f" />
          <path d="M55 64 Q60 68, 65 64" fill="none" stroke="#173a35" strokeWidth="2" strokeLinecap="round" />
          <path d="M38 46 C38 24, 82 24, 82 46 Z" fill="#22544b" />
          <line x1="41" y1="42" x2="79" y2="42" stroke="#ff6b4a" strokeWidth="2.5" />
        </g>
      </svg>
    ),
    2: (
      // Dr. Meera Nair: Female, General Surgery — side-swept hair, waving hand & clipboard
      <svg viewBox="0 0 120 120" className="doctor-illustration female" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#fceee6" />
        <g className="subtle-float">
          <path d="M36 48 C33 65, 37 82, 46 84 L76 84 C83 78, 85 56, 80 42 Z" fill="#1c1513" />
          <path d="M26 108 C26 82, 94 82, 94 108 Z" fill="#ffffff" />
          <path d="M46 82 L60 100 L74 82 Z" fill="#87a6e8" />
          <path d="M44 72 Q50 92, 58 92 Q66 92, 72 72" fill="none" stroke="#475552" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="53" y="65" width="14" height="16" fill="#9c6342" />
          <circle cx="40" cy="56" r="3.6" fill="#9c6342" />
          <circle cx="80" cy="56" r="3.6" fill="#9c6342" />
          <circle cx="60" cy="54" r="20" fill="#9c6342" />
          <path d="M40 48 C39 27, 81 27, 80 48 C74 37, 48 37, 40 48 Z" fill="#1c1513" />
          <g className="subtle-wave">
            <path d="M84 86 L96 70" stroke="#9c6342" strokeWidth="7" strokeLinecap="round" />
            <circle cx="97" cy="68" r="5.5" fill="#9c6342" />
            <line x1="96" y1="67" x2="103" y2="61" stroke="#9c6342" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="98" y1="69" x2="105" y2="66" stroke="#9c6342" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <rect x="54" y="88" width="16" height="20" rx="2" transform="rotate(8 62 98)" fill="#e7b665" />
          <rect x="59" y="85" width="8" height="4" rx="1" transform="rotate(8 63 87)" fill="#252c2a" />
        </g>
      </svg>
    ),
    3: (
      // Dr. Kiran Shetty: Male, Cardiology — neat side part, stethoscope, coral heart badge
      <svg viewBox="0 0 120 120" className="doctor-illustration male" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#e7f3f7" />
        <g className="subtle-float">
          <path d="M24 108 C24 80, 96 80, 96 108 Z" fill="#ffffff" />
          <path d="M42 81 L60 104 L78 81 Z" fill="#9fc2d9" />
          <path d="M28 84 C38 80, 48 95, 48 108 L20 108 Z" fill="#22544b" />
          <path d="M92 84 C82 80, 72 95, 72 108 L100 108 Z" fill="#22544b" />
          <path d="M43 72 Q50 96, 60 96 Q70 96, 77 72" fill="none" stroke="#2c3e3a" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="96" r="4.5" fill="#2c3e3a" />
          <path d="M81 90 C78 87, 75 90, 79 94 L81 96 L83 94 C87 90, 84 87, 81 90 Z" fill="#ff6b4a" />
          <rect x="52" y="65" width="16" height="16" fill="#d99b72" />
          <circle cx="37" cy="56" r="4" fill="#d99b72" />
          <circle cx="83" cy="56" r="4" fill="#d99b72" />
          <circle cx="60" cy="55" r="21.5" fill="#d99b72" />
          <circle cx="50" cy="55" r="1.6" fill="#17221f" />
          <circle cx="70" cy="55" r="1.6" fill="#17221f" />
          <path d="M55 63 Q60 67, 65 63" fill="none" stroke="#173a35" strokeWidth="2" strokeLinecap="round" />
          <path d="M38 47 C37 25, 83 25, 82 47 C76 36, 44 37, 38 47 Z" fill="#1c2321" />
        </g>
      </svg>
    ),
    4: (
      // Dr. Sneha Iyer: Female, Dermatology — long flowing hair, round glasses, warm coral top
      <svg viewBox="0 0 120 120" className="doctor-illustration female" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#f9ecec" />
        <g className="subtle-float">
          <path d="M35 48 C30 66, 33 92, 42 96 L78 96 C87 92, 90 66, 85 48 Z" fill="#291815" />
          <path d="M26 108 C26 82, 94 82, 94 108 Z" fill="#ffffff" />
          <path d="M45 82 L60 101 L75 82 Z" fill="#ff6b4a" />
          <rect x="53" y="65" width="14" height="16" fill="#dfa078" />
          <circle cx="39" cy="55" r="3.6" fill="#dfa078" />
          <circle cx="81" cy="55" r="3.6" fill="#dfa078" />
          <circle cx="60" cy="54" r="20.5" fill="#dfa078" />
          <circle cx="50" cy="53" r="6.5" fill="none" stroke="#173a35" strokeWidth="1.8" />
          <circle cx="70" cy="53" r="6.5" fill="none" stroke="#173a35" strokeWidth="1.8" />
          <line x1="56.5" y1="53" x2="63.5" y2="53" stroke="#173a35" strokeWidth="1.8" />
          <circle cx="50" cy="53" r="1.5" fill="#17221f" />
          <circle cx="70" cy="53" r="1.5" fill="#17221f" />
          <path d="M55 62 Q60 66, 65 62" fill="none" stroke="#173a35" strokeWidth="2" strokeLinecap="round" />
          <path d="M39 48 C39 26, 81 26, 81 48 C74 36, 46 36, 39 48 Z" fill="#291815" />
        </g>
      </svg>
    ),
    5: (
      // Dr. Rohit Verma: Male, Orthopedics — short cropped hair, teal accent, blue folder
      <svg viewBox="0 0 120 120" className="doctor-illustration male" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#eaf3ef" />
        <g className="subtle-float">
          <path d="M24 108 C24 80, 96 80, 96 108 Z" fill="#ffffff" />
          <path d="M42 81 L60 104 L78 81 Z" fill="#1d6670" />
          <path d="M43 72 Q50 96, 60 96 Q70 96, 77 72" fill="none" stroke="#394d48" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="60" cy="96" r="4" fill="#394d48" />
          <rect x="52" y="65" width="16" height="16" fill="#c98b63" />
          <circle cx="37" cy="56" r="4" fill="#c98b63" />
          <circle cx="83" cy="56" r="4" fill="#c98b63" />
          <circle cx="60" cy="55" r="21.5" fill="#c98b63" />
          <circle cx="50" cy="55" r="1.6" fill="#17221f" />
          <circle cx="70" cy="55" r="1.6" fill="#17221f" />
          <path d="M55 63 Q60 67, 65 63" fill="none" stroke="#173a35" strokeWidth="2" strokeLinecap="round" />
          <path d="M39 46 C39 27, 81 27, 81 46 Z" fill="#2c2a29" />
          <rect x="30" y="88" width="16" height="20" rx="2" fill="#2c6fa8" />
        </g>
      </svg>
    ),
    6: (
      // Dr. Anita Desai: Female, Neurology — sleek bob cut, mint accent, stethoscope
      <svg viewBox="0 0 120 120" className="doctor-illustration female" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#edf6f2" />
        <g className="subtle-float">
          <path d="M36 46 C34 62, 37 78, 45 80 L75 80 C83 78, 86 62, 84 46 Z" fill="#1b1615" />
          <path d="M26 108 C26 82, 94 82, 94 108 Z" fill="#ffffff" />
          <path d="M45 82 L60 101 L75 82 Z" fill="#22544b" />
          <path d="M44 72 Q50 93, 60 93 Q70 93, 76 72" fill="none" stroke="#3f5851" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="93" r="3.8" fill="#ff6b4a" />
          <rect x="53" y="65" width="14" height="16" fill="#d79b76" />
          <circle cx="39" cy="55" r="3.6" fill="#d79b76" />
          <circle cx="81" cy="55" r="3.6" fill="#d79b76" />
          <circle cx="60" cy="54" r="20.5" fill="#d79b76" />
          <circle cx="50" cy="54" r="1.5" fill="#17221f" />
          <circle cx="70" cy="54" r="1.5" fill="#17221f" />
          <path d="M55 62 Q60 66, 65 62" fill="none" stroke="#173a35" strokeWidth="2" strokeLinecap="round" />
          <path d="M39 48 C39 27, 81 27, 81 48 C73 38, 47 38, 39 48 Z" fill="#1b1615" />
        </g>
      </svg>
    ),
    7: (
      // Dr. Vikram Rao: Male, Pediatrics — friendly wave, warm smile, soft blue/coral accents
      <svg viewBox="0 0 120 120" className="doctor-illustration male" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#eaf4f8" />
        <g className="subtle-float">
          <path d="M24 108 C24 80, 96 80, 96 108 Z" fill="#ffffff" />
          <path d="M42 81 L60 104 L78 81 Z" fill="#6aa6c8" />
          <path d="M43 72 Q50 95, 60 95 Q70 95, 77 72" fill="none" stroke="#364b47" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="60" cy="95" r="4" fill="#ff6b4a" />
          <rect x="52" y="65" width="16" height="16" fill="#d3966e" />
          <circle cx="37" cy="56" r="4" fill="#d3966e" />
          <circle cx="83" cy="56" r="4" fill="#d3966e" />
          <circle cx="60" cy="55" r="21.5" fill="#d3966e" />
          <circle cx="50" cy="55" r="1.6" fill="#17221f" />
          <circle cx="70" cy="55" r="1.6" fill="#17221f" />
          <path d="M54 63 Q60 68, 66 63" fill="none" stroke="#173a35" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M38 46 C38 25, 82 25, 82 46 C75 35, 45 35, 38 46 Z" fill="#231e1c" />
          <g className="subtle-wave">
            <path d="M85 86 L97 70" stroke="#d3966e" strokeWidth="7" strokeLinecap="round" />
            <circle cx="98" cy="68" r="5.5" fill="#d3966e" />
          </g>
        </g>
      </svg>
    ),
    8: (
      // Dr. Pooja Menon: Female, Gynecology — half-up hair, glasses, soft rose/teal coat
      <svg viewBox="0 0 120 120" className="doctor-illustration female" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#f9eef2" />
        <g className="subtle-float">
          <path d="M36 48 C32 65, 35 88, 43 92 L77 92 C85 88, 88 65, 84 48 Z" fill="#231614" />
          <path d="M26 108 C26 82, 94 82, 94 108 Z" fill="#ffffff" />
          <path d="M45 82 L60 101 L75 82 Z" fill="#c96a7b" />
          <rect x="53" y="65" width="14" height="16" fill="#da9c75" />
          <circle cx="39" cy="55" r="3.6" fill="#da9c75" />
          <circle cx="81" cy="55" r="3.6" fill="#da9c75" />
          <circle cx="60" cy="54" r="20.5" fill="#da9c75" />
          <rect x="45" y="50" width="11" height="7" rx="2" fill="none" stroke="#173a35" strokeWidth="1.8" />
          <rect x="64" y="50" width="11" height="7" rx="2" fill="none" stroke="#173a35" strokeWidth="1.8" />
          <line x1="56" y1="53.5" x2="64" y2="53.5" stroke="#173a35" strokeWidth="1.8" />
          <circle cx="50" cy="53.5" r="1.4" fill="#17221f" />
          <circle cx="70" cy="53.5" r="1.4" fill="#17221f" />
          <path d="M55 62 Q60 66, 65 62" fill="none" stroke="#173a35" strokeWidth="2" strokeLinecap="round" />
          <path d="M39 48 C39 27, 81 27, 81 48 C74 37, 46 37, 39 48 Z" fill="#231614" />
        </g>
      </svg>
    ),
  };

  if (avatars[doctor.id]) {
    return avatars[doctor.id];
  }

  // Fallback for any extra doctor ID based on gender
  const initial = doctor.name.replace(/^Dr\.\s*/i, "").trim()[0] || doctor.name[0];
  return (
    <svg viewBox="0 0 120 120" className={`doctor-illustration ${isFemale ? "female" : "male"}`} aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill={isFemale ? "#fceee6" : "#e6f2ef"} />
      <g className="subtle-float">
        <path d="M26 108 C26 82, 94 82, 94 108 Z" fill="#ffffff" />
        <path d="M44 82 L60 101 L76 82 Z" fill={isFemale ? "#ff6b4a" : "#22544b"} />
        <circle cx="60" cy="55" r="21" fill="#d49770" />
        <text x="60" y="61" textAnchor="middle" fontSize="18" fontWeight="800" fill="#173a35">
          {initial}
        </text>
      </g>
    </svg>
  );
}

function DoctorCard({ doctor, onBook }) {
  return (
    <article className="doctor-card">
      <div className="avatar">
        <DoctorAvatar doctor={doctor} />
      </div>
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