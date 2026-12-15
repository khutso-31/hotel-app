export default function RoomDetails({ room, onBack, onChoose }) {
  return (
    <div className="screen">
      <a onClick={onBack} style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}>
        Back
      </a>
      <h1 style={{ margin: '10px 0' }}> {room.name}</h1>

      <img
        src={room.img}
        alt={room.name}
        style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 16 }}
      />

      <div className="grid">
        <div className="card card-body">
          <p>
            <b>Max Guests:</b> {room.guests} Guests
            <br />
            <b>Bed:</b> {room.bed}
            <br />
            <b>Feature:</b> {room.feature}
            <br />
            <b>Size:</b> {room.size}
          </p>
        </div>
        <div className="card card-body">
          <p>
            ✅ Breakfast Included
            <br />✅ Free cancellation up to 48 hours before arrival
          </p>
          <h2 style={{ marginTop: 10 }}>R{room.price} / night</h2>
          <button
            className="btn btn-gold"
            style={{ marginTop: 10, width: '100%' }}
            onClick={onChoose}
          >
            Choose Dates
          </button>
        </div>
      </div>
    </div>
  )
}
