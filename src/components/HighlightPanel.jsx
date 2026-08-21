import React, { useState } from "react";
import "../styles/HighPanel.css";
import weatherIcons from "../Services/icons";

export default function HighPanel({ weather, date }) {
  const [expanded, setExpanded] = useState(false);

  if (!weather) return null;

  const primaryHighlights = [
    {
      label: "Feels Like",
      value: weather.feelsLike,
      icon: weatherIcons.temp
    },
    {
      label: "Humidity",
      value: `${weather.humidity}%`,
      icon: weatherIcons.humidity
    },
    {
      label: "Wind",
      value: `${weather.windspeed} km/h`,
      icon: weatherIcons["wind-icon"]
    }
  ];

  const extraHighlights = [
    {
      label: "Pressure",
      value: `${weather.pressure} hPa`,
      icon: weatherIcons.pressure
    },
    {
      label: "Visibility",
      value: `${weather.visibility} km`,
      icon: weatherIcons.visibility
    },
    {
      label: "UV Index",
      value: weather.uvIndex,
      icon: weatherIcons["uv-index"]
    }
  ];

  const highlights = expanded
    ? [...primaryHighlights, ...extraHighlights]
    : primaryHighlights;

  return (
    <div className="highpanel">
      
      <div className="highpanel-header">
        <h3>{date ? `${date} Highlights` : "Today's Highlights"}</h3>
      </div>

      <div className="highpanel-grid">
        {highlights.map((item, index) => (
          <div className="highpanel-card" key={index}>
            <img src={item.icon} alt="" className="icon" />

            <div className="card-info">
              <p className="label">{item.label}</p>
              <p className="value">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="toggle-btn"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "See Less" : "See More"}
      </button>

    </div>
  );
}