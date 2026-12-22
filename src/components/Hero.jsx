import "./styles/Hero.css"

const Hero = () => {
  return (
    <section className="hero">
      <div className="heroContent">
        <p className="heroEyebrow">WELCOME TO REMY AUTOS</p>

        <h1>
          Find Quality Cars
          <span> in Lagos.</span>
        </h1>

        <p className="heroDescription">
          Discover quality vehicles, carefully selected to make
          your next journey worthwhile.
        </p>

        <div className="heroActions">
          <a href="#vehicles" className="heroPrimary">
            Browse Vehicles
          </a>

          <a href="#contact" className="heroSecondary">
            Contact Us
          </a>
        </div>
      </div>

      <div className="heroVisual">
        <img
          className="heroImage"
          src="/image/GLC 200 4MATIC 2018_04 side view.jpg"
          alt="Luxury Mercedes-Benz SUV at Remys Autos in Lagos Nigeria"
        />
      </div>
    </section>
  )
}

export default Hero
