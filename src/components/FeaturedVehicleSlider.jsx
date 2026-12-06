import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import VehiclesArray from "../../Data/vehicles";
import "./styles/FeaturedVehicleSlider.css";

const FeaturedVehicleSlider = () => {
    const featuredVehicles = VehiclesArray.slice(0, 6);
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === featuredVehicles.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? featuredVehicles.length - 1 : prevIndex - 1
        );
    };

    const touchStartX = useRef(0);

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const difference = touchStartX.current - touchEndX;

        if (difference > 50) {
            nextSlide();
        } else if (difference < -50) {
            prevSlide();
        }
    };

    return (
        <section className="featuredSlider">
            <div
                className="featuredSlide"
                style={{
                    backgroundImage: `url("${featuredVehicles[currentIndex].Image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div className="featuredSlideOverlay">
                    <p>{featuredVehicles[currentIndex].Year}</p>

                    <h2>{featuredVehicles[currentIndex].Carname}</h2>

                    <h3>{featuredVehicles[currentIndex].Price}</h3>

                    <Link
                        to={`/vehicle/${featuredVehicles[currentIndex].id}`}
                        className="featuredSlideButton"
                    >
                        Explore Vehicle
                    </Link>
                </div>
                <button className="sliderArrow prevArrow" onClick={prevSlide}>
                    &#8592;
                </button>

                <button className="sliderArrow nextArrow" onClick={nextSlide}>
                    &#8594;
                </button>
            </div>
            <div className="sliderIndicators">
                {featuredVehicles.map((vehicle, index) => (
                    <button
                        key={vehicle.id}
                        className={currentIndex === index ? "activeIndicator" : ""}
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Go to featured vehicle ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default FeaturedVehicleSlider;