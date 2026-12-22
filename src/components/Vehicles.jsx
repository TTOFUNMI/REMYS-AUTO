import { useState, useEffect } from "react";
import { supabase } from "../supabase";
import "./styles/Vehicles.css";
import { Link } from "react-router-dom";
import FeaturedVehicleCard from "./FeaturedVehicleCard";
import FeaturedVehicleSlider from "./FeaturedVehicleSlider";
import CollectionVehicleCard from "./CollectionVehicleCard";

const Vehicles = ({ featuredOnly = false }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      const { data, error } = await supabase
        .from("Vehicles")
        .select("*")
        .eq("availability", "Available")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching vehicles:", error);
      } else {
        setVehicles(data.map((vehicle) => ({
          ...vehicle,
          Image: vehicle.images?.[0] || "",
          Carname: vehicle.name,
          Year: vehicle.year ?? vehicle.manufacture_year ?? "",
          Price: `₦${Number(vehicle.price).toLocaleString()}`,
          Mileage: vehicle.mileage || "",
          Transmission: vehicle.transmission || "",
          FuelType: vehicle.fuel_type || "",
          Description: vehicle.description || "",
          condition: vehicle.condition || "",
          bodyType: vehicle.body_type || "",
        })));
      }

      setLoading(false);
    };

    fetchVehicles();
  }, []);
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [slectedCondition, setSelectedCondition] = useState("");
  const [selectBodyType, setSelectBodyType] = useState("");
  const [sortOption, setSortOption] = useState("newest");

  const filteredVehicles = vehicles.filter((vehicle) => {
    const make = vehicle.Carname.toLowerCase();
    const term = searchTerm.toLowerCase();
    const year = Number(vehicle.Year.toString());
    const condition = (vehicle.condition || "").toLowerCase();
    const vehiclePrice = Number(vehicle.Price.replace(/₦|,/g, ""));
    const bodyType = (vehicle.bodyType || "").toLowerCase();
    return make.includes(term) && (minPrice === "" || vehiclePrice >= Number(minPrice)) && (maxPrice === "" || vehiclePrice <= Number(maxPrice)) && (selectedYear === "" || year === Number(selectedYear)) && (slectedCondition === "" || condition === slectedCondition) && (selectBodyType === "" || bodyType === selectBodyType);
  });

  const sortedVehicles = [...filteredVehicles].sort((a, b) => {
    if (sortOption === "newest") {
      return b.Year - a.Year;
    } else if (sortOption === "oldest") {
      return a.Year - b.Year;
    } else if (sortOption === "highest") {
      return Number(b.Price.replace(/₦|,/g, "")) - Number(a.Price.replace(/₦|,/g, ""));;
    } else if (sortOption === "lowest") {
      return Number(a.Price.replace(/₦|,/g, "")) - Number(b.Price.replace(/₦|,/g, ""));;
    }
  });

  const displayedVehicles = featuredOnly
    ? vehicles.slice(0, 6)
    : sortedVehicles;

  return (
    <section
      className={`vehiclesSection ${featuredOnly ? "featuredSection" : "inventorySection"}`}
      id="vehicles"
    >
      {!featuredOnly && <FeaturedVehicleSlider />}
      {featuredOnly && (<div className="vehiclesHeading">
        <p className="sectionEyebrow">THE REMY AUTOS COLLECTION</p>
        <h2 className="featuredCars">Featured Vehicles</h2>
        <p className="sectionSubtitle">
          Explore quality SUVs, luxury cars and affordable vehicles for sale in Lagos, Nigeria.
        </p>
      </div>
      )}
      {!featuredOnly && (
        <div>
          <div className="vehiclesHeading">
            <p className="sectionEyebrow">THE REMY AUTOS COLLECTION</p>
            <h2 className="featuredCars">Vehicle Collections</h2>
            <p className="sectionSubtitle">
              Browse our available cars for sale in Lagos, including SUVs, sedans and luxury vehicles.
            </p>
          </div>
          <div className="vehicleSearch">
            <input
              className="vehicleSearchInput"
              type="text"
              placeholder="Search by make or model..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <input
              className="vehicleSearchInput"
              type="number"
              placeholder="Min price (₦)"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <input
              className="vehicleSearchInput"
              type="number"
              placeholder="Max price (₦)"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
            <select
              className="vehicleSearchInput"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="">All Years</option>
              <option value="2014">2014</option>
              <option value="2016">2016</option>
              <option value="2021">2021</option>
              <option value="2022">2022</option>
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
            <select
              className="vehicleSearchInput"
              value={slectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
            >
              <option value="">All Conditions</option>
              <option value="brand new">Brand New</option>
              <option value="nigerian used">Nigerian Used</option>
              <option value="foreign used">Foreign Used</option>
            </select>
            <select
              className="vehicleSearchInput"
              value={selectBodyType}
              onChange={(e) => setSelectBodyType(e.target.value)}
            >
              <option value="">All Body Types</option>
              <option value="sedan">Sedan</option>
              <option value="suv">SUV</option>
            </select>
            <div className="sortControl">
              <label>Sort By</label>
              <select
                className="sortSelect"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Price</option>
                <option value="lowest">Lowest Price</option>
              </select>
            </div>
            <button className="clearSearchButton" onClick={() => { setSearchTerm(""); setMinPrice(""); setMaxPrice(""); setSelectedYear(""); setSelectedCondition(""); setSelectBodyType(""); setSortOption("newest"); }}>Clear</button>
          </div>
        </div>
      )}
      <p aria-live="polite">
        {loading
          ? "Loading vehicles..."
          : displayedVehicles.length > 0
            ? featuredOnly
              ? `${displayedVehicles.length} Featured Vehicles`
              : `${displayedVehicles.length} vehicles found`
            : "No vehicles found"}
      </p>
      <div className={`vehicleAlign ${featuredOnly ? "featuredVehicleAlign" : ""}`}>
        {displayedVehicles.map((vehicle) =>
          featuredOnly ? (
            <FeaturedVehicleCard key={vehicle.id} vehicle={vehicle} />
          ) : (
            <CollectionVehicleCard key={vehicle.id} vehicle={vehicle} />
          )
        )}
      </div>
      {featuredOnly && (
        <div className="viewAllVehicles">
          <Link to="/vehicles">
            View All Vehicles →
          </Link>
        </div>
      )}
    </section>
  )
}

export default Vehicles
