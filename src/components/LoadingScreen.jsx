export default function LoadingScreen() {

  return (

    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-light">

      <div
        className="spinner-border text-info mb-3"
        role="status"
      ></div>

      <p>Loading weather data...</p>

    </div>
  );
}