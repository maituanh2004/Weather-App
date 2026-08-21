import "../styles/WeatherCard.css";

export default function WeatherCard({ weather }) {

  return (

    <div className="weather-card">

      <div className="weather-header">

        <div>
          <h3 className="weather-location">{weather.location}</h3>
          <p className="weather-date">{weather.date}</p>
        </div>

        <div className="rain-box">
          <span>Chance of Rain</span>
          <h4>{weather.rainChance}%</h4>
        </div>

      </div>


      <div className="weather-main">

        <div className="temp-section">
          <h1 className="temp">{weather.temp}</h1>
          <p className="desc">{weather.description}</p>
        </div>

        <img
          src={weather.icon}
          alt="weather"
          className="weather-icon"
        />

      </div>

    </div>
  );
}