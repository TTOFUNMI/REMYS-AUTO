
import { useState } from "react"
import "./styles/Newsletter.css"

const Newsletter = () => {
  const [emailInput, setEmailInput] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Newsletter subscriptions will be available soon!")
  }

  return (
    <section className="newsletterSection">
      <div className="newsletterContent">
        <p className="newsletterEyebrow">STAY IN THE LOOP</p>
        <h2>Stay Ahead of the Market.</h2>
        <p>
          Be among the first to hear about new arrivals,
          featured vehicles and updates from Remy Autos.
        </p>

        <form className="newsletterForm" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            required
          />
          <button type="submit">Coming Soon</button>
        </form>

        <span className="newsletterNote">
          Newsletter subscriptions are coming soon.
        </span>
      </div>
    </section>
  )
}

export default Newsletter
