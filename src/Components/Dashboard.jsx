export default function Dashboard({ onNew }) {
  return (
    <main className="screen">
      <p className="eyebrow">V Hotel operations</p>
      <h1>Welcome back</h1>
      <p>Here is a snapshot of today at the hotel.</p>

      <section className="stats" aria-label="Hotel overview">
        <article className="stat">
          <b>24</b>
          <span>Rooms</span>
        </article>
        <article className="stat">
          <b>18</b>
          <span>Occupied</span>
        </article>
        <article className="stat">
          <b>6</b>
          <span>Arrivals today</span>
        </article>
      </section>

      <section className="dashboard-panel card">
        <div>
          <p className="eyebrow">Reservations</p>
          <h2>Manage guest stays</h2>
          <p>Create a booking for a guest and review their stay details.</p>
        </div>
        <button className="btn" onClick={onNew}>
          Create booking
        </button>
      </section>
    </main>
  )
}
