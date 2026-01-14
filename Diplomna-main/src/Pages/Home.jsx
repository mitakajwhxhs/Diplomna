import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (specialty) p.set("specialty", specialty);
    if (city) p.set("city", city);
    if (name) p.set("name", name);
    navigate(`/doctors?${p.toString()}`);
  };

  return (
    <main className="container hero">
      <div className="heroGrid">
        <div>
          <h1>Намерете лекар и резервирайте час онлайн</h1>
          <p className="muted">
            MedLink: търсене по специалност и град, профили на лекари и записване на час.
          </p>

          <form className="card searchCard" onSubmit={onSearch}>
            <div className="field">
              <label>Специалност</label>
              <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                <option value="">Избери специалност</option>
                <option value="Кардиолог">Кардиолог</option>
                <option value="Дерматолог">Дерматолог</option>
                <option value="Ортопед">Ортопед</option>
              </select>
            </div>

            <div className="field">
              <label>Град</label>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="">Избери град</option>
                <option value="София">София</option>
                <option value="Пловдив">Пловдив</option>
                <option value="Варна">Варна</option>
              </select>
            </div>

            <div className="field">
              <label>Име</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Търси по име…" />
            </div>

            <button className="btn">Търси</button>
          </form>
        </div>

        <aside className="card infoBox">
          <h3>Какво е MedLink?</h3>
          <p className="muted">
            Намери специалист и запази час онлайн — бързо и удобно.
          </p>
        </aside>
      </div>
    </main>
  );
}
