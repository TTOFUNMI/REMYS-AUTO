import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import VehiclesArray from "/Data/vehicles"
import "./styles/VehicleDetails.css"

const VehicleDetails = () => {
  const { id } = useParams()
  const vehicle = VehiclesArray.find((item) => item.id === id)
  const similarVehicles = VehiclesArray.filter(
    (item) =>
      item.id !== vehicle.id &&
      item.bodyType === vehicle.bodyType &&
      item.bodyType !== ""
  ).slice(0, 3)
  const [depositPercentage, setDepositPercentage] = useState(20)

  const [activeImage, setActiveImage] = useState(0)
  const [openSpecification, setOpenSpecification] = useState("Performance")
  const [selectedChartVehicle, setSelectedChartVehicle] = useState(null)
  const [recentlyViewed, setRecentlyViewed] = useState([])
  const [isFavourite, setIsFavourite] = useState(false)
  const [favouritesLoaded, setFavouritesLoaded] = useState(false)

  useEffect(() => {
    const savedVehicles = JSON.parse(localStorage.getItem("recentlyViewed")) || []

    const updatedVehicles = [
      vehicle,
      ...savedVehicles.filter((item) => item.id !== vehicle.id)
    ].slice(0, 5)

    localStorage.setItem("recentlyViewed", JSON.stringify(updatedVehicles))
    setRecentlyViewed(updatedVehicles)
  }, [vehicle])

  if (!vehicle) {
    return <h2>Vehicle not found.</h2>
  }

  const vehiclePrice = Number(
    vehicle.Price.replace(/[^\d]/g, "")
  )

  const depositAmount = vehiclePrice * depositPercentage / 100

  const formatPrice = (amount) =>
    `₦${Math.round(amount).toLocaleString("en-NG")}`

  const chartVehicles = VehiclesArray
    .filter((item) =>
      item.bodyType === vehicle.bodyType &&
      item.bodyType !== "" &&
      item.Price
    )
    .map((item) => ({
      ...item,
      numericPrice: Number(item.Price.replace(/[^\d]/g, ""))
    }))
    .sort((a, b) => a.numericPrice - b.numericPrice)

  const highestPrice = Math.max(
    ...chartVehicles.map((item) => item.numericPrice),
    1
  )

  const chartPoints = chartVehicles.map((item, index) => ({
    ...item,
    x: 50 + index * (500 / Math.max(chartVehicles.length - 1, 1)),
    y: 220 - (item.numericPrice / highestPrice) * 190
  }))

  const images = vehicle.images?.length
    ? vehicle.images
    : [
      vehicle.Image,
      vehicle.Image,
      vehicle.Image,
      vehicle.Image
    ]


  const specificationGroups = [
    {
      title: "Performance",
      items: [
        ["Mileage", vehicle.mileage],
        ["Transmission", vehicle.transmission],
        ["Fuel Type", vehicle.fuelType],
        ["Engine", vehicle.engine],
        ["Drivetrain", vehicle.drivetrain]
      ]
    },
    {
      title: "Exterior",
      items: [
        ["Body Type", vehicle.bodyType],
        ["Exterior Colour", vehicle.exteriorColor]
      ]
    },
    {
      title: "Interior",
      items: [
        ["Interior Colour", vehicle.interiorColor]
      ]
    },
    {
      title: "Safety",
      items: [
        ["Features", vehicle.features?.join(", ")]
      ]
    },
    {
      title: "Other Details",
      items: [
        ["Condition", vehicle.condition],
        ["Location", vehicle.location]
      ]
    }
  ].map((group) => ({
    ...group,
    items: group.items.filter(
      ([label, value]) => value !== "" && value !== null && value !== undefined
    )
  }))


  const whatsappMessage = encodeURIComponent(
    `Hello Remy Autos, I'm interested in the ${vehicle.Year} ${vehicle.Carname}. Stock Number: ${vehicle.stockNumber}. Please provide more information.`
  )

  const handleFavourite = () => {
    if (!isFavourite) {
      setIsFavourite(true)
    } else {
      setIsFavourite(false)
    }
  }

  useEffect(() => {
    const favouriteVehicle = JSON.parse(localStorage.getItem("favourites")) || []

    const favouritedVehicle = favouriteVehicle.some((item) => item.id === vehicle.id);

    setIsFavourite(favouritedVehicle)
    setFavouritesLoaded(true)
  }, [vehicle.id])

  useEffect(() => {
    if (favouritesLoaded) {
      const favouriteVehicle = JSON.parse(localStorage.getItem("favourites")) || [] 

      if (isFavourite) { 
      const newFavouritedVehicle = favouriteVehicle.filter((item) => item.id !== vehicle.id)
        newFavouritedVehicle.push(vehicle)
        localStorage.setItem("favourites", JSON.stringify(newFavouritedVehicle))
      } else {
        const updatedFavourites = favouriteVehicle.filter((item) => item.id !== vehicle.id)
        localStorage.setItem("favourites", JSON.stringify(updatedFavourites))
      }
    }

  }, [isFavourite, vehicle.id, favouritesLoaded])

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
          <button className={`favouriteButton ${isFavourite ? "active" : ""}`} onClick={() => handleFavourite()}>{!isFavourite ? "♡" : "♥"}</button>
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
              <strong className={`availabilityStatus ${vehicle.availability ? vehicle.availability.toLowerCase().replace(" ", "-") : "unknown"}`}>
                {vehicle.availability || "Contact us"}
              </strong>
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

          <div className="specificationAccordion">
            {specificationGroups.map((group) => (
              <div className="specificationGroup" key={group.title}>
                <button
                  className="specificationToggle"
                  onClick={() =>
                    setOpenSpecification(
                      openSpecification === group.title ? null : group.title
                    )
                  }
                >
                  <span>{group.title}</span>
                  <span className="specificationIcon">
                    {openSpecification === group.title ? "−" : "+"}
                  </span>
                </button>

                {openSpecification === group.title && (
                  <div className="specificationContent">
                    {group.items.length > 0 ? (
                      group.items.map(([label, value]) => (
                        <div className="specificationItem" key={label}>
                          <span>{label}</span>
                          <strong>{value}</strong>
                        </div>
                      ))
                    ) : (
                      <p className="specificationEmpty">
                        Information coming soon.
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>



        <section className="priceChartSection">
          <p>REMY AUTOS INVENTORY</p>
          <h2>Price Comparison</h2>

          <span className="chartVehicleName">
            {vehicle.bodyType} listings · Lowest to highest
          </span>

          {chartVehicles.length > 1 ? (

            <div className="lineChart">

              <div className="chartSelectedInfo">
                {selectedChartVehicle ? (
                  <>
                    <span>{selectedChartVehicle.Year} {selectedChartVehicle.Carname}</span>
                    <strong>{formatPrice(selectedChartVehicle.numericPrice)}</strong>
                  </>
                ) : (
                  <>
                    <span>{vehicle.Carname}</span>
                    <strong>{vehicle.Price}</strong>
                  </>
                )}
              </div>
              
              <div className="chartScroll">
              <div className="chartPlot">

                <div className="chartYAxis">
                  <span>{formatPrice(highestPrice)}</span>
                  <span>{formatPrice(highestPrice * 0.75)}</span>
                  <span>{formatPrice(highestPrice * 0.5)}</span>
                  <span>{formatPrice(highestPrice * 0.25)}</span>
                  <span>₦0</span>
                </div>
                <div className="chartGraphColumn">

                <div className="chartGraphArea">

                  <svg
                    viewBox="0 0 600 260"
                    preserveAspectRatio="none"
                  >
                    {[30, 80, 130, 180, 230].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="600"
                        y2={y}
                        className="chartGridLine"
                      />
                    ))}

                    <defs>
                      x<linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--text-color)" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="var(--text-color)" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <polygon
                      points={`0,260 ${chartPoints.map((point) => `${point.x},${point.y}`).join(" ")} 600,260`}
                      fill="url(#chartAreaGradient)"
                    />

                    <polyline
                      points={chartPoints.map((point) => `${point.x},${point.y}`).join(" ")}
                      className="chartLine"
                    />

                    {chartPoints.map((point) => (
                      <circle
                        key={point.id}
                        cx={point.x}
                        cy={point.y}
                        r={point.id === vehicle.id ? 7 : 4}
                        className={
                          point.id === vehicle.id
                            ? "chartActivePoint"
                            : "chartPoint"
                        }
                      />
                    ))}
                  </svg>

                  {chartPoints.map((point) => (
                    <button
                      key={point.id}
                      className={`chartPointButton ${selectedChartVehicle?.id === point.id ? "selected" : ""
                        }`}
                      style={{
                        left: `${(point.x / 600) * 100}%`,
                        top: `${(point.y / 260) * 100}%`
                      }}
                      onClick={() => setSelectedChartVehicle(point)}
                      aria-label={`${point.Carname}, ${formatPrice(point.numericPrice)}`}
                    />
                  ))}

                </div>

               <div className="lineChartLabels">
                {chartPoints.map((point) => (
                  <div key={point.id} className="chartLabel"  style={{
                        left: `${(point.x / 600) * 100}%`,
                      }}>
                  <strong>{formatPrice(point.numericPrice)}</strong>
                  <span>{point.Carname}</span>
                  </div>
                ))}
              </div>
              </div>
              </div>
             </div>
            </div>

          ) : (
            <div className="chartNotice">
              <span>Not enough comparable listings yet</span>
              <p>More listings will appear here as our inventory grows.</p>
            </div>
          )}

          <p className="chartDisclaimer">
            Prices are based on current Remy Autos asking prices, not historical market movements.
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

      {similarVehicles.length > 0 && (<section className="similarVehicles">
        <p>YOU MAY ALSO LIKE</p>
        <h2>Similar Vehicles</h2>
        <div className="similarVehiclesGrid">
          {similarVehicles.map((item) => (
            <Link to={`/vehicle/${item.id}`} className="similarVehicleLink" key={item.id}>
              <div className="similarVehicleCard">
                <img src={item.Image} alt={item.Carname} />
                <h3>{item.Carname}</h3>
                <p>{item.Year}</p>
                <strong>{item.Price}</strong>
                <p className="similarVehicleAction">view Details →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>)}

      {recentlyViewed.filter((item) => item.id !== vehicle.id).length > 0 && <section className="recentlyViewedSection">
        <p>YOUR BROWSING HISTORY</p>
        <h2>Recently Viewed</h2>
        <div className="recentlyViewedGrid">
          {recentlyViewed
            .filter((item) => item.id !== vehicle.id)
            .map((item) => (
              <Link
                to={`/vehicle/${item.id}`}
                className="similarVehicleLink"
                key={item.id}
              >
                <div className="similarVehicleCard">
                  <img src={item.Image} alt={item.Carname} />
                  <h3>{item.Carname}</h3>
                  <p>{item.Year}</p>
                  <strong>{item.Price}</strong>
                  <p className="similarVehicleAction">View Details →</p>
                </div>
              </Link>
            ))}
        </div>
      </section>}

    </main>
  )
}

export default VehicleDetails
