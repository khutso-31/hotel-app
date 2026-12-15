export default function Confirmation({ booking, onHome }) {
  return (
    <main className="screen confirmation">
      <div className="confirmation-mark" aria-hidden="true">
        ✓
      </div>
      <p className="eyebrow">Booking confirmed</p>
      <h1>We look forward to welcoming you.</h1>
      {booking ? (
        <div className="card confirmation-card">
          <h2>{booking.room.name}</h2>
          <dl>
            <div>
              <dt>Guest</dt>
              <dd>{booking.guestName}</dd>
            </div>
            <div>
              <dt>Dates</dt>
              <dd>
                {booking.checkIn} to {booking.checkOut} ({booking.nights} nights)
              </dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{booking.guests}</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>R{booking.total}</dd>
            </div>
          </dl>
          <p>A confirmation summary will be sent to {booking.email}.</p>
        </div>
      ) : (
        <p>Your booking details are unavailable. Please return home to start a new booking.</p>
      )}
      <button className="btn" onClick={onHome}>
        Back to home
      </button>
    </main>
  )
}
