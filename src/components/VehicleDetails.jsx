
import { useState } from "react"
import { useParams, Link } from "react-router-dom"
import VehiclesArray from "/Data/vehicles"
import "./styles/VehicleDetails.css"

const VehicleDetails = () => {
    const { id } = useParams()
    const vehicle = VehiclesArray.find((item) => item.id === id)
    const [depositPercentage, setDepositPercentage] = useState(20)

    const [activeImage, setActiveImage] = useState(0)

    if (!vehicle) {
        return <h2>Vehicle not found.</h2>
    }

    const vehiclePrice = Number(
  vehicle.Price.replace(/[^\d]/g, "")
)

const depositAmount = vehiclePrice * depositPercentage / 100

const formatPrice = (amount) =>
  `₦${Math.round(amount).toLocaleString("en-NG")}`

    const images = vehicle.images?.length
        ? vehicle.images
        : [
            vehicle.Image,
            vehicle.Image,
            vehicle.Image,
            vehicle.Image
        ]

    const specifications = [
        ["Mileage", vehicle.mileage],
        ["Transmission", vehicle.transmission],
        ["Fuel Type", vehicle.fuelType],
        ["Engine", vehicle.engine],
        ["Condition", vehicle.condition],
        ["Body Type", vehicle.bodyType],
        ["Exterior Colour", vehicle.exteriorColor],
        ["Interior Colour", vehicle.interiorColor],
        ["Drivetrain", vehicle.drivetrain],
        ["Location", vehicle.location]
    ].filter((item) => item[1] !== "" && item[1] !== null)

    const whatsappMessage = encodeURIComponent(
        `Hello Remy Autos, I'm interested in the ${vehicle.Year} ${vehicle.Carname}. Stock Number: ${vehicle.stockNumber}. Please provide more information.`
    )

    return (
        <main className="vehicleDetailsPage">

            <div className="vehicleBreadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/#vehicles">Vehicles</Link>
                <span>/</span>
                <span>{vehicle.Carname}</span>
            </div>

            <section className="vehicleMain">

                <div className="vehicleGallery">

                    <div className="mainVehicleImage">
                        <img
                            src={images[activeImage]}
                            alt={vehicle.Carname}
                        />

                        <span className="galleryStock">
                            {vehicle.stockNumber}
                        </span>
                    </div>

                    <div className="vehicleThumbnails">
                        {images.map((image, index) => (
                            <button
                                key={index}
                                className={activeImage === index ? "activeThumbnail" : ""}
                                onClick={() => setActiveImage(index)}
                            >
                                <img src={image} alt={`${vehicle.Carname} ${index + 1}`} />
                            </button>
                        ))}
                    </div>

                </div>

                <div className="vehicleSummary">

                    <p className="summaryEyebrow">REMY AUTOS / VEHICLE DETAILS</p>

                    <h1>{vehicle.Carname}</h1>

                    <p className="summaryYear">{vehicle.Year} MODEL</p>

                    <div className="summaryPrice">
                        <h2>{vehicle.Price}</h2>
                        {vehicle.negotiable && <span>Negotiable</span>}
                    </div>

                    <div className="summaryDivider" />
                    <div className="financePanel">
  <h3>Finance Options</h3>
  <p className="financeDescription">
    Adjust your deposit to see how much you would pay upfront.
  </p>

  <div className="depositInfo">
    <div>
      <span>Down Payment</span>
      <strong>{depositPercentage}%</strong>
    </div>

    <strong>{formatPrice(depositAmount)}</strong>
  </div>

  <input
    type="range"
    min="10"
    max="80"
    step="5"
    value={depositPercentage}
    onChange={(e) => setDepositPercentage(Number(e.target.value))}
    className="depositSlider"
    style={{
      background: `linear-gradient(to right, var(--text-color) ${((depositPercentage - 10) / 70) * 100}%, var(--card-border) ${((depositPercentage - 10) / 70) * 100}%)`
    }}
  />

  <div className="depositLabels">
    <span>10% deposit</span>
    <span>80% deposit</span>
  </div>

  <div className="financeDivider" />

  <div className="financeBalance">
    <span>Remaining Balance</span>
    <strong>{formatPrice(vehiclePrice - depositAmount)}</strong>
  </div>

  <p className="financeDisclaimer">
    Illustrative deposit calculation only. Contact Remy Autos for available payment arrangements.
  </p>
</div>

                    <div className="summaryQuickInfo">
                        <div>
                            <span>Stock Number</span>
                            <strong>{vehicle.stockNumber}</strong>
                        </div>

                        <div>
                            <span>Condition</span>
                            <strong>{vehicle.condition || "Not specified"}</strong>
                        </div>

                        <div>
                            <span>Availability</span>
                            <strong>{vehicle.availability || "Contact us"}</strong>
                        </div>
                    </div>

                    <a
                        href={`https://wa.me/2347045004251?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="summaryEnquiry"
                    >
                        Enquire About This Vehicle ↗
                    </a>

                    <p className="summaryNote">
                        Interested? Contact us directly for more information
                        and inspection arrangements.
                    </p>

                </div>

            </section>


<div className="vehicleDataLayout">
  <section className="vehicleSpecifications">
    <div className="specificationHeading">
      <div>
        <p>GET TO KNOW THE VEHICLE</p>
        <h2>Specifications</h2>
      </div>
    </div>

    {specifications.length > 0 ? (
      <div className="specificationGrid">
        {specifications.map(([label, value]) => (
          <div className="specificationItem" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    ) : (
      <p>Contact us for vehicle specifications.</p>
    )}
  </section>

  <section className="priceChartSection">
    <p>MARKET INSIGHTS</p>
    <h2>Avg. Price Range</h2>
    <span className="chartVehicleName">
      {vehicle.Year} {vehicle.Carname}
    </span>

    <div className="priceChart">
      <div className="chartNotice">
        <span>Market data coming soon</span>
        <p>
          Verified pricing trends for this model will appear here
          when sufficient market data is available.
        </p>
      </div>
    </div>

    <p className="chartDisclaimer">
      Market insights will be based on verified comparable listings.
    </p>
  </section>
</div>


            <section className="vehicleFeatures">

                <p>WHAT IT OFFERS</p>
                <h2>Features & Equipment</h2>

                <div className="vehicleFeaturesGrid">
                    {vehicle.features.map((feature, index) => (
                        <div key={index} className="vehicleFeature">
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
