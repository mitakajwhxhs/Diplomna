import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DoctorCard from "../Components/DoctorCard";

export default function Doctors() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const params = useMemo(() => new URLSearchParams(search), [search]);

  const [specialty, setSpecialty] = useState(params.get("specialty") || "");
  const [city, setCity] = useState(params.get("city") || "");
  const [name, setName] = useState(params.get("name") || "");

  useEffect(() => {
    setSpecialty(params.get("specialty") || "");
    setCity(params.get("city") || "");
    setName(params.get("name") || "");
  }, [params]);

  const doctors = [
    { id: "1", name: "Д-р Иван Иванов", specialty: "Кардиолог", city: "София" },
    { id: "2", name: "Д-р Мария Петрова", specialty: "Дерматолог", city: "Пловдив" },
    { id: "3", name: "Д-р Георги Димитров", specialty: "Ортопед", city: "Варна" },
  ];

  const filtered = doctors.filter((d) =>
    (!specialty || d.specialty === specialty) &&
    (!city || d.city === city) &&
    (!name || d.name.toLowerCase().includes(name.toLowerCase()))
  );

  const apply = () => {
    const p = new URLSearchParams();
    if (specialty) p.set("specialty", specialty);
    if (city) p.set("city", city);
    if (name) p.set("name", name);
    navigate(`/doctors?${p.toString()}`);
  };

  return (
    <main className="container">
      <h2 className="pageTitle">Резултати</h2>

      <div className="doctorsLayout">
        <aside className="card filtersCard">
          <div className="field">
            <label>Специалност</label>
            <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
              <option value="">Всички</option>
              <option value="Кардиолог">Кардиолог</option>
              <option value="Дерматолог">Дерматолог</option>
              <option value="Ортопед">Ортопед</option>
            </select>
          </div>

          <div className="field">
            <label>Град</label>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">Всички</option>
              <option value="София">София</option>
              <option value="Пловдив">Пловдив</option>
              <option value="Варна">Варна</option>
            </select>
          </div>

          <div className="field">
            <label>Име</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Търси…" />
          </div>

          <button className="btnSecondary" type="button" onClick={apply}>Приложи</button>
        </aside>

        <section className="listGrid">
          {filtered.map((doc) => <DoctorCard key={doc.id} doctor={doc} />)}
          {!filtered.length && <p>Няма намерени лекари.</p>}
        </section>
      </div>
    </main>
  );
}
