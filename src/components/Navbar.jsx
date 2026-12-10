function Navbar() {
  return (
    <header>
      <a href="#top" className="logo">
        <span className="logo-mark">+</span>CareConnect
      </a>
      <nav>
        <a href="#doctors">Find Doctors</a>
        <a href="#appointments">My Appointments</a>
        <a className="nav-cta" href="#doctors">
          Book now
        </a>
      </nav>
    </header>
  );
}
export default Navbar;