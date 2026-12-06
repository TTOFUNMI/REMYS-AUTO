import { useEffect, useState } from "react";
import {Link} from "react-router-dom";
import CollectionVehicleCard from "../components/CollectionVehicleCard";
import "../components/styles/Favourites.css";

const Favourites = () => {
    const [favourites, setFavourites] = useState([]);

    useEffect(() => {
        const storedFavourites = JSON.parse(localStorage.getItem("favourites")) || [];
        setFavourites(storedFavourites);
    }, []);

    const removeFromFavourites = (vehicleId) => { 
      const availableFavourites = favourites.filter((vehicle) => vehicle.id !== vehicleId);
      setFavourites(availableFavourites);
      localStorage.setItem("favourites", JSON.stringify(availableFavourites));
    }

   return (
    <section className="favouritesPage">
        <h1 className="favouritesTitle">♡ Favourites</h1>
        {favourites.length === 0 ? (
            <div>
                <p className="noFavourites">You have no favourite vehicles yet.</p>
                <Link to="/" className="backToHome">Back to Home</Link>
            </div>
        ) : (
            <div className="favouritesList">
                {favourites.map((vehicle) => (
                    <CollectionVehicleCard
    key={vehicle.id}
    vehicle={vehicle}
    onRemove={removeFromFavourites}
/>
                ))}
            </div>  
        )}
    </section>
   )
}

export default Favourites;