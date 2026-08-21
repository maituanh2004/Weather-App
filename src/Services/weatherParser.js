import weatherIcons from "./icons.js";
function formatDate(dateString) {

  const date = new Date(dateString);

  return date.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short"
  });

}
function getDayName(dateString) {

  const date = new Date(dateString);

  return date.toLocaleDateString("en-US", {
    weekday: "short"
  });

}


function getNextHours(data) {

  const hours = [];
  const now = new Date().getHours();

  for (let i = 1; i <= 24; i++) {

    const index = now + i;

    if (index > 23) {
      hours.push(data.days[1].hours[index % 24]);
    } else {
      hours.push(data.days[0].hours[index]);
    }

  }

  return hours;

}


function getNextDays(data) {

  const days = [];

  for (let i = 1; i <= 7; i++) {
    days.push(data.days[i]);
  }

  return days;

}
export function getWeatherData(apiData, unit) {

  const today = apiData.days[0];
  const hourNow = today.hours[new Date().getHours()];

  const parts = apiData.resolvedAddress.split(",");

  const location =
    `${parts[0].trim()}, ${parts[parts.length - 1].trim()}`;

  const unitSymbol = unit === "metric" ? "C" : "F";


  const currentWeather = {
    date: formatDate(today.datetime),
    temp: `${Math.round(hourNow.temp)}°${unitSymbol}`,
    description: hourNow.conditions,
    location: location,
    icon: weatherIcons[hourNow.icon],
    rainChance: Math.round(
      hourNow.precipprob ?? today.precipprob ?? 0
    )

  };



  const todayHighlights = {
    feelsLike: `${Math.round(hourNow.feelslike)}°${unitSymbol}`,
    humidity: Math.round(hourNow.humidity),
    windspeed: Math.round(hourNow.windspeed),
    pressure: Math.round(hourNow.pressure),
    visibility: Math.round(hourNow.visibility),
    uvIndex: today.uvindex

  };



  const next24HoursData =
    getNextHours(apiData).map(hour => ({
      date: hour.datetime.split(":")[0] + "H",
      temp: `${Math.round(hour.temp)}°${unitSymbol}`,
      icon: weatherIcons[hour.icon]
    }));



  const nextWeekData =
    getNextDays(apiData).map(day => ({

      date: formatDate(day.datetime),
      high: `${Math.round(day.tempmax)}°${unitSymbol}`,
      temp: `${Math.round(day.temp)}°${unitSymbol}`,
      description: day.conditions,
      rainChance: Math.round(day.precipprob ?? 0),
      icon: weatherIcons[day.icon],
      hours: day.hours.map(hour => ({
        date: hour.datetime.split(":")[0] + "H",
        temp: `${Math.round(hour.temp)}°${unitSymbol}`,
        icon: weatherIcons[hour.icon]

      })),

      highlights: {

        feelsLike:
          `${Math.round(day.feelslikemax)}°${unitSymbol}`,
        humidity: Math.round(day.humidity),
        windspeed: Math.round(day.windspeed),
        pressure: Math.round(day.pressure),
        visibility: Math.round(day.visibility),
        uvIndex: day.uvindex

      }

    }));


  return {

    currentWeather,
    todayHighlights,
    next24HoursData,
    nextWeekData,
    location

  };

}