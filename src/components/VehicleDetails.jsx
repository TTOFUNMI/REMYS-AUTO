import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import "./styles/VehicleDetails.css"
import CollectionVehicleCard from "./CollectionVehicleCard";
import { supabase } from "../supabase";
import {
  Gauge,
  Fuel,
  Settings2,
  Route,
  CarFront,
  Palette,
  ShieldCheck,
  MapPin,
  ClipboardCheck
} from "lucide-react";

const VehicleDetails = () => {
  const { id } = useParams()
  const [dbVehicles, setDbVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false)
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [enquirySuccess, setEnquirySuccess] = useState(false)


  useEffect(() => {
    const fetchVehicles = async () => {
      const { data, error } = await supabase
        .from("Vehicles")
        .select("*")

      if (error) {
        console.error("Error fetching vehicles:", error);
      } else {
        const formattedVehicles = data.map((item) => ({
          ...item,
          Image: item.images?.[0] || "",
          Carname: item.name,
          Year: item.year ?? item.manufacture_year ?? "",
          Price: `₦${Number(item.price).toLocaleString("en-NG")}`,
          stockNumber: item.stock_number,
          bodyType: item.body_type || "",
          fuelType: item.fuel_type || "",
          exteriorColor: item.exterior_color || "",
          interiorColor: item.interior_color || "",
          features: item.features || [],
          images: item.images || []
        }));

        setDbVehicles(formattedVehicles);
      }

      setLoading(false);
    };

    fetchVehicles();
  }, []);
  const vehicle = dbVehicles.find((item) => String(item.id) === id);

  useEffect(() => {
    if (!vehicle) return;

    document.title = `${vehicle.Year} ${vehicle.Carname} for Sale in Lagos | Remys Autos`;
    const metaDescription = document.querySelector('meta[name="description"]');

    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        `${vehicle.Year} ${vehicle.Carname} for sale in ${vehicle.location || "Lagos"}, Nigeria. View specifications, price and enquire with Remys Autos.`.slice(0, 160)
      );
    }
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      `${window.location.origin}/vehicle/${vehicle.id}`
    );

    const ogUrl = document.querySelector('meta[property="og:url"]');

    if (ogUrl) {
      ogUrl.setAttribute(
        "content",
        `${window.location.origin}/vehicle/${vehicle.id}`
      );
    }

    const ogImage = document.querySelector('meta[property="og:image"]');

    if (ogImage && vehicle.images?.[0]) {
      ogImage.setAttribute("content", vehicle.images[0]);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');

    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        `${vehicle.Year} ${vehicle.Carname} for Sale | Remys Autos`
      );
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');

    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        `${vehicle.Year} ${vehicle.Carname} for sale in ${vehicle.location || "Lagos"}, Nigeria. View specifications and enquire with Remys Autos.`.slice(0, 160)
      );
    }

    let structuredData = document.querySelector(
      'script[type="application/ld+json"]'
    );

    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }

    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: `${vehicle.Year} ${vehicle.Carname}`,
      sku: vehicle.stockNumber || String(vehicle.id),
      description: vehicle.description || `${vehicle.Carname} for sale in Lagos, Nigeria.`,
      image: vehicle.images?.length ? vehicle.images : [vehicle.Image],
      address: {
        "@type": "PostalAddress",
        addressLocality: vehicle.location || "Lagos",
        addressCountry: "NG"
      },
      brand: {
        "@type": "Brand",
        name: vehicle.manufacturer || vehicle.Carname.split(" ")[0]
      },
      manufacturer: {
        "@type": "Organization",
        name: vehicle.manufacturer || vehicle.Carname.split(" ")[0]
      },
      offers: {
        "@type": "Offer",
        price: Number(vehicle.price),
        priceCurrency: "NGN",
        availability: vehicle.availability === "Available"
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        itemCondition: vehicle.condition === "Brand New"
          ? "https://schema.org/NewCondition"
          : vehicle.condition === "Foreign Used" || vehicle.condition === "Nigerian Used"
            ? "https://schema.org/UsedCondition"
            : undefined,
        url: `${window.location.origin}/vehicle/${vehicle.id}`
      }
    });

  }, [vehicle]);

  console.log("Matching vehicle:", vehicle);
  console.log("URL ID:", id);
  console.log("Database IDs:", dbVehicles.map((item) => item.id));

  const similarVehicles = dbVehicles.filter(
    (item) =>
      item.id !== vehicle?.id &&
      item.bodyType === vehicle?.bodyType &&
      item.bodyType !== ""
  ).slice(0, 3);
  const [depositPercentage, setDepositPercentage] = useState(20)

  const [activeImage, setActiveImage] = useState(0)
  const [openSpecification, setOpenSpecification] = useState("Performance")
  const [selectedChartVehicle, setSelectedChartVehicle] = useState(null)
  const [recentlyViewed, setRecentlyViewed] = useState([])
  const [isFavourite, setIsFavourite] = useState(false)
  const [favouritesLoaded, setFavouritesLoaded] = useState(false)

  useEffect(() => {
    if (!vehicle) return;
    const savedVehicles = JSON.parse(localStorage.getItem("recentlyViewed")) || []

    const updatedVehicles = [
      vehicle,
      ...savedVehicles.filter((item) => item.id !== vehicle.id)
    ].slice(0, 5)

    localStorage.setItem("recentlyViewed", JSON.stringify(updatedVehicles))
    setRecentlyViewed(updatedVehicles)
  }, [vehicle])

  useEffect(() => {
    if (!vehicle) return;
    const favouriteVehicle = JSON.parse(localStorage.getItem("favourites")) || []

    const favouritedVehicle = favouriteVehicle.some((item) => item.id === vehicle.id);

    setIsFavourite(favouritedVehicle)
    setFavouritesLoaded(true)
  }, [vehicle?.id])

  useEffect(() => {
    if (!vehicle || !favouritesLoaded) return;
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

  }, [isFavourite, vehicle?.id, favouritesLoaded])

  if (loading) {
    return <h2>Loading vehicle...</h2>
  }

  if (!vehicle) {
    return <h2>Vehicle not found.</h2>
  }

  const vehiclePrice = Number(
    vehicle.Price.replace(/[^\d]/g, "")
  )

  const depositAmount = vehiclePrice * depositPercentage / 100

  const formatPrice = (amount) =>
    `₦${Math.round(amount).toLocaleString("en-NG")}`

  const chartVehicles = dbVehicles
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

  const specificationIcons = {
    "Mileage": Gauge,
    "Transmission": Settings2,
    "Fuel Type": Fuel,
    "Engine": Settings2,
    "Drivetrain": Route,
    "Body Type": CarFront,
    "Exterior Colour": Palette,
    "Interior Colour": Palette,
    "Features": ShieldCheck,
    "Condition": ClipboardCheck,
    "Location": MapPin
  };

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

  const handleFavourite = () => {
    if (!isFavourite) {
      setIsFavourite(true)
    } else {
      setIsFavourite(false)
    }
  }

  const handleVehicleEnquiry = async () => {
    if (submittingEnquiry) return
    if (!customerName.trim() || !customerPhone.trim() || !customerEmail.trim()) {
      alert("Please fill in your name, phone number and email.")
      return
    }
    setSubmittingEnquiry(true)
    try {

      const { error } = await supabase
        .from("Enquiries")
        .insert([
          {
            customer_name: customerName,
            phone: customerPhone,
            email: customerEmail,
            vehicle_name: `${vehicle.Year} ${vehicle.Carname}`,
            message: `Interested in ${vehicle.Carname}. Stock Number: ${vehicle.stockNumber}. Please provide more information.`
          }
        ])

      if (error) {
        console.error("Error saving vehicle enquiry:", error)
        alert("Unable to send enquiry. Please try again.")
        setSubmittingEnquiry(false)
        return
      }

      const whatsappMessage = encodeURIComponent(
        `Hello Remy Autos!

Name: ${customerName}
Phone: ${customerPhone}
Email: ${customerEmail}

Vehicle: ${vehicle.Year} ${vehicle.Carname}
Stock Number: ${vehicle.stockNumber}

Please provide more information.`
      )

      const whatsappURL = `https://wa.me/2347045004251?text=${whatsappMessage}`

      window.open(whatsappURL, "_blank", "noopener,noreferrer")
      setEnquirySuccess(true)
      setCustomerName("")
      setCustomerPhone("")
      setCustomerEmail("")

    } catch (error) {
      console.error("Unexpected enquiry error:", error)
      alert("Something went wrong. Please try again.")
    } finally {
      setSubmittingEnquiry(false)
    }

    setSubmittingEnquiry(false)
  }

  const getFeatureIcon = (feature) => {
    const name = feature.toLowerCase();

    if (name.includes("sunroof")) return CarFront;
    if (name.includes("leather")) return Palette;
    if (name.includes("camera")) return ShieldCheck;
    if (name.includes("parking")) return CarFront;
    if (name.includes("airbag")) return ShieldCheck;
    if (name.includes("bluetooth")) return Settings2;
    if (name.includes("cruise")) return Gauge;

    return ClipboardCheck;
  };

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
        <div className="vehicleLeftColumn">

          <div className="vehicleGallery">

            <div className="mainVehicleImage">
              <img
                src={images[activeImage]}
                alt={`${vehicle.Year} ${vehicle.Carname} for sale in Lagos, Nigeria`}
                fetchPriority="high"
                loading="eager"
                decoding="async"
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
                  <img
                    src={image}
                    alt={`${vehicle.Carname} ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>

          </div>

          <div className="mobileVehicleIntro">
            <p className="summaryEyebrow">REMY AUTOS / VEHICLE DETAILS</p>

            <h1>{vehicle.Carname}</h1>

            <button
              className={`favouriteButton ${isFavourite ? "active" : ""}`}
              onClick={handleFavourite}
            >
              {!isFavourite ? "♡" : "♥"}
            </button>

            <p className="summaryYear">{vehicle.Year} MODEL</p>

            <div className="summaryPrice">
              <h2>{vehicle.Price}</h2>
              {vehicle.negotiable && <span>Negotiable</span>}
            </div>
          </div>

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
                            {(() => {
                              const Icon = specificationIcons[label];
                              return Icon ? <Icon size={18} strokeWidth={1.7} /> : null;
                            })()}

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
        </div>

        <div className="vehicleSummary">

          <p className="summaryEyebrow">REMY AUTOS / VEHICLE DETAILS</p>

          <h2>{vehicle.Carname}</h2>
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

          <div className="vehicleEnquiryForm">
            <div className="vehicleEnquiryHeading">
              <h3>Interested in this vehicle?</h3>
              <p>Leave your details and our team will get back to you.</p>
            </div>
            <input
              type="text"
              placeholder="Your full name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="Your phone number"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Your email address"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              required
            />
          </div>

          <button
            className="summaryEnquiry"
            onClick={handleVehicleEnquiry}
            disabled={submittingEnquiry}
          >
            {submittingEnquiry ? "Sending Enquiry..." : "Enquire About This Vehicle ↗"}
          </button>

          {enquirySuccess && (
            <p className="enquirySuccess">
              Your enquiry has been submitted successfully! We'll be in touch soon.
            </p>
          )}

          <p className="summaryNote">
            Interested? Contact us directly for more information
            and inspection arrangements.
          </p>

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
                        <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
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
                      <div key={point.id} className="chartLabel" style={{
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


      <div className="vehicleDataLayout">

      </div>

      <section className="vehicleFeatures">

        <p>WHAT IT OFFERS</p>
        <h2>Features & Equipment</h2>

        <div className="vehicleFeaturesGrid">
          {vehicle.features.map((feature, index) => (
            <div key={index} className="vehicleFeature">
              {(() => {
                const Icon = getFeatureIcon(feature);
                return <Icon size={18} strokeWidth={1.7} />;
              })()}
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
            <CollectionVehicleCard key={item.id} vehicle={item} />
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
              <CollectionVehicleCard key={item.id} vehicle={item} />
            ))}
        </div>
      </section>}
    </main>
  )
}

export default VehicleDetails
