function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo">
        <span className="logo-icon">T</span>
        TechNova
      </a>

      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;