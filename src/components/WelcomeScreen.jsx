import { useState } from "react";
import "../styles/WelcomeScreen.css";
import icon from "../assets/imagehome.png";

export default function WelcomeScreen({ search }) {

  const [city, setCity] = useState("");

  function startSearch() {
    if (!city.trim()) return;
    search(city);
  }

  return (
    <div className="welcome-container">

      <div className="welcome-icon">
        <img src={icon} alt="weather icon" />
      </div>

      <div className="welcome-content">

        <h1 className="mb-3">Weather App</h1>

        <p className="mb-4">
          Enter a city to view weather forecast
        </p>

        <div className="d-flex">

          <input
            className="form-control me-2"
            placeholder="City name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button
            className="btn btn-info"
            onClick={startSearch}
          >
            Search
          </button>

        </div>

      </div>

    </div>
  );
}