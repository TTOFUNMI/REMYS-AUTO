import { Link } from "react-router-dom";
import "./styles/FeaturedVehicleCard.css";
import { useEffect, useRef } from "react";
import { Gauge, Settings2, Fuel } from "lucide-react";

const FeaturedVehicleCard = ({ vehicle }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => observer.disconnect();
    }, []);
    return (
        <div className="featuredVehicleCard" ref={cardRef}>
            <div className="featuredVehicleImage">
                <img src={vehicle.Image} alt={vehicle.Carname} />
            </div>

            <div className="featuredVehicleInfo">
                <p className="featuredVehicleYear">{vehicle.Year}</p>

                <h3>{vehicle.Carname}</h3>

                <p className="featuredVehicleDescription">
                    {vehicle.Description}
                </p>

                <div className="featuredVehicleSpecs">
                    <span><Gauge size={15} /> {vehicle.Mileage || "N/A"}</span>
                    <span><Settings2 size={15} /> {vehicle.Transmission || "N/A"}</span>
                    <span><Fuel size={15} /> {vehicle.FuelType || "N/A"}</span>
                </div>

                <div className="featuredVehiclePriceGroup">
  <span>OUR PRICE</span>
  <p className="featuredVehiclePrice">{vehicle.Price}</p>
</div>

                <Link
                    to={`/vehicle/${vehicle.id}`}
                    className="featuredVehicleLink"
                >
                    Explore Vehicle
                </Link>
            </div>
        </div>
    );
};

export default FeaturedVehicleCard;