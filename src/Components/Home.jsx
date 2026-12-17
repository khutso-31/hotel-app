export default function Home({ rooms, heroImage, onView }) {
  const featuredRooms = [rooms[1], rooms[0], rooms[2]].filter(Boolean)

  return (
    <main className="screen home-screen">
      <section className="hero-panel">
        <img className="hero-image" src={heroImage} alt="Coastal stay at V Hotel" />
        <div className="hero-copy">
          <p className="eyebrow">A Cape Town coastal retreat</p>
          <p>Thoughtful rooms, warm hospitality, and the Atlantic Ocean just beyond your window.</p>
          <div className="suite-actions" aria-label="Explore our suites">
            {featuredRooms.map((room) => (
              <button className="btn suite-button" key={room.id} onClick={() => onView(room)}>
                {room.name}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
