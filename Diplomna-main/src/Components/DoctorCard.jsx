import { Link, useLocation } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const location = useLocation();

  return (
    <div className="card doctorCard">
      <h3 style={{ margin: 0 }}>{doctor.name}</h3>

      <div className="badgeRow">
        <span className="badge">{doctor.specialty}</span>
        <span className="badge">{doctor.city}</span>
      </div>

      <div className="row">
        <Link className="btnSecondary linkBtn" to={`/doctor/${doctor.id}${location.search}`}>Профил</Link>
        <Link to={`/book/${doctor.id}${location.search}`}>
          <button className="btn">Запази час</button>
        </Link>
      </div>
    </div>
  );
}
