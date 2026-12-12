import { supabase } from "../supabase"
import { useState } from "react"
import "./styles/ContactForm.css"

const ContactForm = () => {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [vehicle, setVehicle] = useState("")
  const [message, setMessage] = useState("")
  const [enquirySuccess, setEnquirySuccess] = useState(false)

  const handleSubmittedForm = async (e) => {
    e.preventDefault()

    const { error } = await supabase
      .from("Enquiries")
      .insert([
        {
          customer_name: name,
          phone: phone,
          email: email,
          vehicle_name: vehicle,
          message: message
        }
      ])

    if (error) {
      console.error("Error saving enquiry:", error)
      alert("Something went wrong. Please try again.")
      return
    }

    const whatsappMessage = `
Hello Remy Autos!

Name: ${name}
Phone: ${phone}
Email: ${email}
Vehicle of Interest: ${vehicle || "Not specified"}

Enquiry:
${message}
    `

    const whatsappURL = `https://wa.me/2347045004251?text=${encodeURIComponent(whatsappMessage)}`

    window.open(whatsappURL, "_blank", "noopener,noreferrer")
    setEnquirySuccess(true)
    setName("")
setPhone("")
setEmail("")
setVehicle("")
setMessage("")
  }

  return (
    <section className="contactFormSection">
      <div className="contactFormHeading">
        <p className="formEyebrow">GET IN TOUCH</p>
        <h2>Let's Find Your Next Car.</h2>
        <p>
          Tell us what you're looking for or ask us about
          a vehicle. We'll be happy to assist.
        </p>
      </div>

      <form className="enquiryForm" onSubmit={handleSubmittedForm}>
        <div className="formGroup">
          <label htmlFor="customerName">Full Name</label>
          <input
            id="customerName"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlFor="customerPhone">Phone Number</label>
          <input
            id="customerPhone"
            type="tel"
            placeholder="Your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlFor="customerEmail">Email Address</label>
          <input
            id="customerEmail"
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlFor="vehicleInterest">Vehicle of Interest</label>
          <input
            id="vehicleInterest"
            type="text"
            placeholder="e.g. Toyota Camry 2022"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
          />
        </div>

        <div className="formGroup">
          <label htmlFor="customerMessage">Your Enquiry</label>
          <textarea
            id="customerMessage"
            placeholder="Tell us what you're looking for..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="enquirySubmit">
          Send Enquiry via WhatsApp
        </button>
        {enquirySuccess && (
  <p className="enquirySuccess">
    Your enquiry has been submitted successfully! We'll be in touch soon.
  </p>
)}
      </form>
    </section>
  )
}

export default ContactForm
