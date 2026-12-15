export default function Home({ rooms, onView }) {
  const featuredRoom = rooms[0]

  return (
    <main className="screen home-screen">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">A Cape Town coastal retreat</p>
          <h1>Stay by the sea. Feel at home.</h1>
          <p>Thoughtful rooms, warm hospitality, and the Atlantic Ocean just beyond your window.</p>
          {featuredRoom && (
            <button className="btn" onClick={() => onView(featuredRoom)}>
              Explore our rooms
            </button>
          )}
        </div>
        {featuredRoom && <img src={featuredRoom.img} alt={featuredRoom.name} />}
      </section>

      <section className="room-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Find your space</p>
            <h2>Rooms made for a getaway</h2>
          </div>
          <p>Every stay comes with the comforts you need to slow down and settle in.</p>
        </div>
        <div className="room-grid">
          {rooms.map((room) => (
            <article className="card room-card" key={room.id}>
              <img src={room.img} alt={room.name} />
              <div className="card-body">
                <p className="eyebrow">{room.feature}</p>
                <h3>{room.name}</h3>
                <p>{room.desc}</p>
                <div className="room-card-footer">
                  <strong>
                    R{room.price} <span>/ night</span>
                  </strong>
                  <button className="btn btn-sea" onClick={() => onView(room)}>
                    View room
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
