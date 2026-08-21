import "../styles/HourlyList.css";

export default function HourlyList({ data }) {
  return (
    <div className="card bg-secondary p-3 mb-3">
      <h5 className="text-light mb-3">Next 24 Hours</h5>

      <div className="hourly-list">
        {data.map((item, i) => (
          <div key={i} className="hourly-item text-light">
            <p className="hour">{item.date}</p>

            <img
              src={item.icon}
              alt="weather icon"
              className="hourly-icon"
            />
            <p className="temp">{item.temp}</p>
          </div>
        ))}
      </div>
    </div>
  );
}