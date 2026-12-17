import { useState } from 'react'

export default function Booking({ room, onConfirm }) {
  const [guestName, setGuestName] = useState('')
  const [email, setEmail] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [error, setError] = useState('')

  function submitBooking(event) {
    event.preventDefault()

    const nights = (Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000
    if (!Number.isFinite(nights) || nights < 1) {
      setError('Check-out must be at least one night after check-in.')
      return
    }

    onConfirm({
      guestName,
      email,
      checkIn,
      checkOut,
      guests: Number(guests),
      room,
      nights,
      total: room.price * nights,
    })
  }

  return (
    <main className="screen">
      <p className="eyebrow">Your stay</p>
      <h1>Complete your booking</h1>
      <div className="booking-layout">
        <form className="form-box booking-form" onSubmit={submitBooking}>
          <label>
            Guest name
            <input
              autoComplete="name"
              required
              value={guestName}
              onChange={(event) => setGuestName(event.target.value)}
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <div className="form-row">
            <label>
              Check-in
              <input
                type="date"
                required
                value={checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
              />
            </label>
            <label>
              Check-out
              <input
                type="date"
                required
                min={checkIn || undefined}
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
              />
            </label>
          </div>
          <label>
            Guests
            <select
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              max={room.guests}
            >
              {Array.from({ length: room.guests }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="btn" type="submit">
            Confirm booking
          </button>
        </form>

        <aside className="card booking-summary">
          <img
            src={room.img}
            alt={room.name}
            style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 16 }}
          />
          <div className="card-body">
            <p className="eyebrow">Selected room</p>
            <h2>{room.name}</h2>
            <p>{room.desc}</p>
            <p className="summary-price">
              R{room.price} <span>/ night</span>
            </p>
          </div>
        </aside>
      </div>
    </main>
  )
}
