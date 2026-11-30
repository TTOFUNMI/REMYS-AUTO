
import VehiclesArray from "../../Data/vehicles"
import VehicleCard from "./VehicleCard"
import "./styles/VehicleCard.css"
import "./styles/Vehicles.css"

const Vehicles = () => {
  return (
    <section className="vehiclesSection" id="vehicles">
      <div className="vehiclesHeading">
        <p className="sectionEyebrow">THE REMY AUTOS COLLECTION</p>
        <h2 className="featuredCars">Featured Vehicles</h2>
        <p className="sectionSubtitle">
          Discover carefully selected vehicles for your next journey.
        </p>
      </div>

      <div className="vehicleAlign">
        {VehiclesArray.map((vehicle, index) => (
          <VehicleCard key={index} vehicle={vehicle} />
        ))}
      </div>
    </section>
  )
}

export default Vehicles
