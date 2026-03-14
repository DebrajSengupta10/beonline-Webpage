import "./Footer.css"

const Footer = () => {
  return (
    <footer className="bo-footer">
      <div className="bo-footer-container">
        <div className="bo-footer-about">
          <h3>BeOnline</h3>
          <p>
            We empower businesses with top-tier digital marketing, SEO, web
            development, and performance-driven solutions to help you grow.
          </p>
        </div>

        <div className="bo-footer-links">
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </div>

        <div className="bo-footer-services">
          <h4>Services</h4>
          <a href="#">SEO</a>
          <a href="#">Performance Marketing</a>
          <a href="#">Website Development</a>
          <a href="#">Website Maintenance</a>
          <a href="#">UI/UX Design</a>
        </div>

        <div className="bo-footer-contact">
          <h4>Contact</h4>
          <p>Email: info@beonline.com</p>
          <p>Phone: +91 98563 45236</p>
          <p>Address: Kolkata, India</p>
        </div>
      </div>

      <div className="bo-footer-bottom">
        <p>© 2024 BeOnline. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer