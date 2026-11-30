
import "./styles/Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footerContent">
        <div className="footerBrand">
          <h2>RemyAutos<span>.</span></h2>
          <p>
            Helping you find the right vehicle.
            Quality listings, clear information and
            straightforward communication.
          </p>
        </div>

        <div className="footerLinks">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#vehicles">The Cars</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footerLinks">
          <h3>Get In Touch</h3>
          <a href="tel:+2347045004251">07045004251</a>
          <a href="mailto:Adeabayotofunmi33@gmail.com">
            Email Us
          </a>
          <a
            href="https://wa.me/2347045004251"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <p>Lagos, Nigeria</p>
        </div>

        <div className="footerLinks">
          <h3>Follow Us</h3>
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="TikTok">TikTok</a>
          <a href="#" aria-label="Facebook">Facebook</a>
        </div>
      </div>

      <div className="footerBottom">
        <p>© {new Date().getFullYear()} Remy Autos. All rights reserved.</p>
        <p>Find Your Next Drive.</p>
      </div>
    </footer>
  )
}

export default Footer
