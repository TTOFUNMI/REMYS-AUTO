
import "./styles/WhyRemyAutos.css"

const WhyChooseRemyAutos = () => {
  const reasons = [
    {
      number: "01",
      title: "Carefully Sourced",
      description:
        "We connect buyers with vehicles sourced through dealerships, independent sellers and trusted contacts."
    },
    {
      number: "02",
      title: "Clear Vehicle Information",
      description:
        "Explore vehicle details, pricing, condition and specifications before making your decision."
    },
    {
      number: "03",
      title: "Direct Communication",
      description:
        "Get in touch with us directly to ask questions, discuss vehicles and arrange the next steps."
    },
    {
      number: "04",
      title: "Buying Assistance",
      description:
        "We help connect you with sellers and guide you through the buying process."
    }
  ]

  return (
    <section className="whySection" id="about">
      <div className="whyHeading">
        <p className="whyEyebrow">THE REMY AUTOS DIFFERENCE</p>

        <h2>More Than Just Finding a Car.</h2>

        <p className="whySubtitle">
          Finding the right vehicle should feel straightforward.
          We're here to help make the process easier.
        </p>
      </div>

      <div className="whyGrid">
        {reasons.map((reason) => (
          <div className="whyCard" key={reason.number}>
            <span className="whyNumber">{reason.number}</span>
            <h3>{reason.title}</h3>
            <p>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseRemyAutos
