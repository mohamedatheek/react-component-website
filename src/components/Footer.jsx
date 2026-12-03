function Footer() {
  return (
    <footer className="footer">

      <h2>TechNova</h2>

      <p>
        Building a better digital future.
      </p>

      <p className="copyright">
        &copy; {new Date().getFullYear()} TechNova.
        All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;