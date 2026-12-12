import { Link } from "react-router-dom";
import "./styles/CollectionVehicleCard.css";

const CollectionVehicleCard = ({ vehicle, onRemove }) => {
    return (
        <div className="collectionVehicleCard">
            <div className="collectionVehicleImage">
                <img
    src={vehicle.Image}
    alt={vehicle.Carname}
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