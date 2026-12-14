import { useEffect, useState } from "react"
import { supabase } from "../supabase"
import "./styles/Footer.css"

const Footer = () => {
  const [socialLinks, setSocialLinks] = useState({
    instagram_url: "",
    tiktok_url: "",
    facebook_url: ""
  })

  useEffect(() => {
    const fetchSocialLinks = async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("instagram_url, tiktok_url, facebook_url")
        .eq("id", 1)
        .maybeSingle()

      if (error) {
        console.error("Error fetching social links:", error)
        return
      }

      if (data) {
        setSocialLinks(data)
      }
    }

    fetchSocialLinks()
  }, [])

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

          {socialLinks.instagram_url && (
            <a href={socialLinks.instagram_url} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}

          {socialLinks.tiktok_url && (
            <a href={socialLinks.tiktok_url} target="_blank" rel="noopener noreferrer">
              TikTok
            </a>
          )}

          {socialLinks.facebook_url && (
            <a href={socialLinks.facebook_url} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          )}
        </div>

        <div className="footerBottom">
          <p>© {new Date().getFullYear()} Remy Autos. All rights reserved.</p>
          <p>Find Your Next Drive.</p>
        </div>
        </div>
    </footer>
  )
}

export default Footer
