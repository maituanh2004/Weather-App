import React, { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import HourlyList from "./components/HourlyList";
import HighlightPanel from "./components/HighlightPanel";
import WeekPanel from "./components/WeekPanel";
import WelcomeScreen from "./components/WelcomeScreen";
import LoadingScreen from "./components/LoadingScreen";
import UnitSwitch from "./components/UnitSwitch";

import { getWeatherData } from "./Services/weatherParser";
const KEY = "78XBBCU7LC6KPRRAYXXVFVK6A";

export default function App() {

  const [queryCity, setQueryCity] = useState("");
  const [unitType, setUnitType] = useState("metric");
  
  const [weather, setWeather] = useState(null);
  const [week, setWeek] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [details, setDetails] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [todayHourly, setTodayHourly] = useState([]);
  const [todayDetails, setTodayDetails] = useState([]);

  const [loading, setLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {

    if (!queryCity) return;

    loadWeather(queryCity);

  }, [queryCity, unitType]);

  async function loadWeather(city) {

    setLoading(true);

    const endpoint =
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=${unitType}&key=${KEY}&contentType=json&iconSets=icons2`;

    try {

      const res = await fetch(endpoint);

      if (!res.ok) throw new Error("City not found");

      const json = await res.json();

      const parsed = getWeatherData(json, unitType);

      setWeather(parsed.currentWeather);
      setWeek(parsed.nextWeekData);
      setHourly(parsed.next24HoursData);
      setDetails(parsed.todayHighlights);

      setTodayHourly(parsed.next24HoursData);
      setTodayDetails(parsed.todayHighlights);

      setShowWelcome(false);
      setSelectedDay(null);
      


    } catch {

      alert("City cannot be found");

    } finally {

      setLoading(false);

    }
  }


  function handleSearch(city) {

    if (!city.trim()) return;

    setQueryCity(city.trim());

  }
  function handleSelectDay(day) {

  if (!day) {
    setSelectedDay(null);

    setHourly(todayHourly);
    setDetails(todayDetails);

    return;
  }

  const newWeather = {
    location: weather.location,
    date: day.date,
    temp: day.temp,
    description: day.description,
    icon: day.icon,
    rainChance: day.rainChance
  };

  setSelectedDay(newWeather);
  setHourly(day.hours);
  setDetails(day.highlights);
}

  return (

    <>
      {showWelcome ? (

        <WelcomeScreen search={handleSearch} />

      ) : (

        <div className="container-fluid min-vh-100 bg-primary">

          {loading ? (

            <LoadingScreen />

          ) : (

            <div className="row p-3">

              <div className="col-lg-8">

                <div className="d-flex justify-content-between mb-3">

                  <UnitSwitch
                    unit={unitType}
                    change={setUnitType}
                  />

                  <SearchBar
                    search={handleSearch}
                  />

                </div>

                  {weather && (
                    <WeatherCard
                      weather={selectedDay || weather}
                    />
                  )}
                <HourlyList data={hourly} />

                <HighlightPanel 
                  weather={details}
                  date={(selectedDay || weather)?.date}
                /> 
                </div>

              <div className="col-lg-4">

                  <WeekPanel
                  days={week}
                  onSelectDay={handleSelectDay}
                />
              </div>

            </div>

          )}

        </div>

      )}
    </>
  );
}