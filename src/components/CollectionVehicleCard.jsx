import { Link } from "react-router-dom";
import "./styles/CollectionVehicleCard.css";
import { Gauge, Settings2, Fuel } from "lucide-react";

const CollectionVehicleCard = ({ vehicle, onRemove }) => {
    return (
        <div className="collectionVehicleCard">
            <div className="collectionVehicleImage">
                <img
                    src={vehicle.Image}
                    alt={`${vehicle.Year} ${vehicle.Carname} for sale in Lagos, Nigeria`}
                    loading="lazy"
                    decoding="async"
                />

                <span className="collectionVehicleYear">
                    {vehicle.Year}
                </span>
                <Link
                    to={`/vehicle/${vehicle.id}`}
                    className="collectionVehicleOverlayLink"
                >
                    VIEW VEHICLE ↗
                </Link>
            </div>
            <div className="collectionVehicleInfo">
                <h3>{vehicle.Carname}</h3>
                <p className="collectionVehicleDescription">
                    {vehicle.Description}
                </p>
                <div className="collectionVehicleSpecs">
                    <span><Gauge size={15} /> {vehicle.Mileage || "N/A"}</span>
                    <span><Settings2 size={15} /> {vehicle.Transmission || "N/A"}</span>
                    <span><Fuel size={15} /> {vehicle.FuelType || "N/A"}</span>
                </div>

                <div className="collectionVehicleBottom">
                    <p>{vehicle.Price}</p>

                    <Link to={`/vehicle/${vehicle.id}`}>
                        Explore <span>➜</span>
                    </Link>
                </div>
                {onRemove && (
                    <button
                        className="collectionRemoveButton"
                        onClick={() => onRemove(vehicle.id)}
                    >
                        Remove from Favourites
                    </button>
                )}
            </div>
        </div>
    );
};

export default CollectionVehicleCard;