import { useEffect, useState } from "react"
import { supabase } from "../supabase"
import "./styles/Footer.css"

const Footer = () => {
  const [siteSettings, setSiteSettings] = useState({
    phone: "",
    email: "",
    location: "",
    whatsapp_number: "",
    instagram_url: "",
    tiktok_url: "",
    facebook_url: "",
business_name: ""
  })

  useEffect(() => {
    const fetchSocialLinks = async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select(`
  phone,
  email,
  location,
  whatsapp_number,
  instagram_url,
  tiktok_url,
  facebook_url,
business_name
`)


        .eq("id", 1)
        .maybeSingle()

      if (error) {
        console.error("Error fetching social links:", error)
        return
      }

      if (data) {
        setSiteSettings(data)
      }
    }

    fetchSocialLinks()
  }, [])

  return (
    <footer className="footer">
      <div className="footerContent">
        <div className="footerBrand">
          <h2>{siteSettings.business_name || "RemyAutos"}<span>.</span></h2>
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

          {siteSettings.phone && (
            <a href={`tel:${siteSettings.phone}`}>
              {siteSettings.phone}
            </a>
          )}

          {siteSettings.email && (
            <a href={`mailto:${siteSettings.email}`}>
              Email Us
            </a>
          )}

          {siteSettings.whatsapp_number && (
            <a
             href={`https://wa.me/${siteSettings.whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          )}

          {siteSettings.location && (
            <p>{siteSettings.location}</p>
          )}
        </div>

        <div className="footerLinks">
          <h3>Follow Us</h3>

          {siteSettings.instagram_url && (
            <a href={siteSettings.instagram_url} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}

          {siteSettings.tiktok_url && (
            <a href={siteSettings.tiktok_url} target="_blank" rel="noopener noreferrer">
              TikTok
            </a>
          )}

          {siteSettings.facebook_url && (
            <a href={siteSettings.facebook_url} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          )}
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
