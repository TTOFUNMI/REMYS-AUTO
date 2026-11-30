
import { useParams, Link } from "react-router-dom"
import VehiclesArray from "/Data/vehicles"
import "./styles/VehicleDetailsOld.css"

const VehicleDetails = () => {
  const { id } = useParams()

  const vehicle = VehiclesArray.find((item) => item.id === id)

  if (!vehicle) {
    return <h2>Vehicle not found.</h2>
  }

  const specifications = [
    ["Condition", vehicle.condition],
    ["Mileage", vehicle.mileage],
    ["Transmission", vehicle.transmission],
    ["Fuel Type", vehicle.fuelType],
    ["Engine", vehicle.engine],
    ["Body Type", vehicle.bodyType],
    ["Exterior Colour", vehicle.exteriorColor],
    ["Interior Colour", vehicle.interiorColor],
    ["Drivetrain", vehicle.drivetrain],
    ["Location", vehicle.location],
  ].filter((item) => item[1] !== "" && item[1] !== null)

  const whatsappMessage = encodeURIComponent(
    `Hello Remy Autos, I'm interested in the ${vehicle.Year} ${vehicle.Carname}. Stock Number: ${vehicle.stockNumber}. Please provide more information.`
  )

  return (
    <main className="vehicleDetailsPage">

      <Link to="/" className="backLink">
        ← Back to Vehicles
      </Link>

      <section className="vehicleShowcase">

        <div className="vehicleGallery">
          <img src={vehicle.Image} alt={vehicle.Carname} />

          <span className="stockBadge">
            STOCK {vehicle.stockNumber}
          </span>
        </div>

        <div className="vehicleInformation">

          <p className="vehicleEyebrow">REMY AUTOS COLLECTION</p>

          <h1>{vehicle.Carname}</h1>

          <p className="vehicleYear">{vehicle.Year} MODEL</p>

          <h2 className="vehiclePrice">{vehicle.Price}</h2>

          <div className="vehicleStatus">
            {vehicle.condition && <span>{vehicle.condition}</span>}
            {vehicle.availability && <span>{vehicle.availability}</span>}
            {vehicle.negotiable && <span>Negotiable</span>}
          </div>

          <p className="vehicleDescription">
            {vehicle.description || "Contact us to learn more about this vehicle and arrange an enquiry."}
          </p>

          <a
            href={`https://wa.me/2347045004251?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="vehicleEnquiryButton"
          >
            Enquire About This Vehicle ↗
          </a>

          <p className="vehicleStockInfo">
            Reference: {vehicle.stockNumber}
          </p>

        </div>

      </section>

      {specifications.length > 0 && (
        <section className="specificationSection">

          <div className="detailsSectionHeading">
            <p>THE DETAILS</p>
            <h2>Vehicle Specifications</h2>
          </div>

          <div className="specificationGrid">
            {specifications.map(([label, value]) => (
              <div className="specificationCard" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

        </section>
      )}

      <section className="featuresSection">

        <div className="detailsSectionHeading">
          <p>BUILT FOR YOUR JOURNEY</p>
          <h2>Features & Equipment</h2>
        </div>

        <div className="featuresGrid">
          {vehicle.features.map((feature, index) => (
            <div className="featureCard" key={index}>
              <span>✓</span>
              {feature}
            </div>
          ))}
        </div>

      </section>

    </main>
  )
}

export default VehicleDetails
