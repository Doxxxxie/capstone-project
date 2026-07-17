function Footer() {
  return (

<footer className="footer" aria-label="Site footer">
    <div className="footer-content">
      <div className="footer-top">
        <div className="about">
          <h4>About</h4>
          <p>This is my capstone project completed alone rather than in group</p>
          <ul>
            <li>
                Link Amaka with 
              <a href="https://github.com/Anurella" aria-label="Link">https://github.com/Anurella</a>
            </li>
            <li>
                Link Ifeoma with
              <a href="https://www.linkedin.com/in/ifeomaokocha" aria-label="Link">https://www.linkedin.com/in/ifeomaokocha</a>
            </li>
            <li>
                TSacademy
              <a href="https://tsacademyonline.com/" aria-label="Link">https://tsacademyonline.com/</a>
            </li>
          </ul>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2025 Chidozie Izunwanne. All rights reserved.</p>
        <div className="links">
          <a href="#" aria-label="Privacy Policy">Privacy & Policy</a>
          <a href="#" aria-label="Terms and Conditions">Terms & Condition</a>
          <a href="#" aria-label="Accessibility Statement">Accessibility</a>
        </div>
      </div>
    </div>
  </footer>
   );
}

export default Footer;