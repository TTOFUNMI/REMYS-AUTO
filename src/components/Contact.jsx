import { useEffect, useState } from "react"
import { supabase } from "../supabase"
import "./styles/Contact.css"

const Contacts = () => {
  const [siteSettings, setSiteSettings] = useState({
  phone: "",
  email: "",
  location: "",
  whatsapp_number: ""
})

useEffect(() => {
  const fetchSettings = async () => {
    const { data, error } = await supabase
      .from("site_settings")
      .select("phone, email, location, whatsapp_number")
      .eq("id", 1)
      .maybeSingle()

    if (error) {
      console.error("Error fetching contact settings:", error)
      return
    }

    if (data) {
      setSiteSettings(data)
    }
  }

  fetchSettings()
}, [])
  return (
    <section className="contactSection" id="contact">
      <div className="contactHeading">
        <p className="contactEyebrow">LET'S CONNECT</p>
        <h2>Have a Vehicle in Mind?</h2>
        <p>
          Questions about a vehicle or looking for something specific?
          Get in touch with us. We'd be happy to help.
        </p>
      </div>

      <div className="contactGrid">
        <a href={`mailto:${siteSettings.email}`}className="contactCard">
          <span>✉</span>
          <h3>Email Us</h3>
          <p>{siteSettings.email}</p>
        </a>

        <a href="tel:+2347045004251" className="contactCard">
          <span>☎</span>
          <h3>Call Us</h3>
          <p>07045004251</p>
        </a>

        <a
          href="https://wa.me/2347045004251"
          target="_blank"
          rel="noopener noreferrer"
          className="contactCard"
        >
          <span>↗</span>
          <h3>WhatsApp</h3>
          <p>Chat with Remy Autos</p>
        </a>
      </div>

      <p className="contactLocation">Proudly serving {siteSettings.location}.</p>
    </section>
  )
}

export default Contacts
