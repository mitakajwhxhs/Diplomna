function BookAppointment() {
  return (
    <main className="booking">
      <h1>Записване на час</h1>

      <form className="booking-form">
        <label>
          Изберете дата:
          <input type="date" />
        </label>

        <label>
          Изберете час:
          <input type="time" />
        </label>

        <button type="submit">Потвърди часа</button>
      </form>
    </main>
  );
}

export default BookAppointment;
