function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow"></div>
      <div className="hero-content">
        <span className="hero-label">
          <span></span> Trusted healthcare, right when you need it
        </span>
        <h1>
          Better care starts with the <em>right doctor.</em>
        </h1>
        <p>
          Find trusted specialists, compare availability, and secure your
          appointment in just a few clicks.
        </p>
        <div className="hero-actions">
          <a className="hero-button" href="#doctors">
            Find a doctor <span>→</span>
          </a>
          <a className="hero-link" href="#appointments">
            View appointments
          </a>
        </div>
        <div className="hero-trust">
          <div className="avatar-stack">
            <span>AR</span>
            <span>KM</span>
            <span>MS</span>
          </div>
          <div>
            <strong>4.9 out of 5</strong>
            <small>Trusted by 12k+ patients</small>
          </div>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="medical-icon">+</div>
        <div className="floating-card availability">
          <span className="status-dot"></span>
          <div>
            <small>Availability</small>
            <strong>Doctors online</strong>
          </div>
        </div>
        <div className="floating-card rating">
          <strong>4.9</strong>
          <span>★★★★★</span>
          <small>Patient rating</small>
        </div>
      </div>
    </section>
  );
}

export default Hero;