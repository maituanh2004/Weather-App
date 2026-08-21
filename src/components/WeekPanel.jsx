import "../styles/WeekPanel.css";

export default function WeekPanel({ days, onSelectDay }) {

  function goToday() {
        onSelectDay(null); 
  }
  return (

    <div className="card bg-secondary text-light weekpanel">

      <div className="weekpanel-title">
        7 Day Forecast
      </div>

      <button
        className="week-today-btn"
        onClick={goToday}
      >
        Today
      </button>

      {days.map((day) => (

        <div
          key={day.date}
          className="week-row"
          onClick={() => onSelectDay(day)}
        >
          <div className="week-day">
            {day.date}
          </div>

          <img
            src={day.icon}
            alt=""
            className="week-icon"
          />

          <div className="week-temp">
            {day.high}
          </div>

        </div>

      ))}

    </div>
  );
}