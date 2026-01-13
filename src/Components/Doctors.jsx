import { useState } from "react";
import DoctorCard from "../Components/DoctorCard";

function Doctors() {
  const doctors = [
    { id: 1, name: "Д-р Иван Иванов", specialty: "Кардиолог", city: "София" },
    { id: 2, name: "Д-р Мария Петрова", specialty: "Дерматолог", city: "Пловдив" },
    { id: 3, name: "Д-р Георги Димитров", specialty: "Ортопед", city: "Варна" },
    { id: 4, name: "Д-р Анна Николова", specialty: "Кардиолог", city: "Пловдив" },
  ];

  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");

  const filteredDoctors = doctors.filter((doctor) => {
    return (
      (specialty === "" || doctor.specialty === specialty) &&
      (city === "" || doctor.city === city)
    );
  });

  return (
    <main className="doctors">
      <h1>Лекари</h1>

      <div className="filters">
        <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
          <option value="">Всички специалности</option>
          <option value="Кардиолог">Кардиолог</option>
          <option value="Дерматолог">Дерматолог</option>
          <option value="Ортопед">Ортопед</option>
        </select>

        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">Всички градове</option>
          <option value="София">София</option>
          <option value="Пловдив">Пловдив</option>
          <option value="Варна">Варна</option>
        </select>
      </div>

      <div className="doctors-list">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </main>
  );
}

export default Doctors;
