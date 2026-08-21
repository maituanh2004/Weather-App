export default function UnitSwitch({ unit, change }) {

  return (
    <div className="btn-group">

      <button
        className={`btn ${unit === "metric" ? "btn-light" : "btn-outline-light"}`}
        onClick={() => change("metric")}
      >
        °C
      </button>

      <button
        className={`btn ${unit === "us" ? "btn-light" : "btn-outline-light"}`}
        onClick={() => change("us")}
      >
        °F
      </button>

    </div>
  );
}