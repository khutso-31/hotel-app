import { useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import RoomDetails from './Components/RoomDetails'
import Booking from './Components/Booking'
import Confirmation from './Components/Confirmation'
import Dashboard from './Components/Dashboard'
import RoomManagement from './Components/RoomManagement'
import Checkout from './Components/Checkout'
import './App.css'

export default function App() {
  const [screen, setScreen] = useState('home')
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [booking, setBooking] = useState(null)

  const rooms = [
    {
      id: 1,
      name: 'Sea View Suite',
      price: 2450,
      guests: 2,
      bed: 'King Bed',
      size: '42 m²',
      feature: 'Private Balcony',
      desc: 'Stunning ocean view, private balcony and luxury bathroom.',
      img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
    },
    {
      id: 2,
      name: 'Garden Double',
      price: 1850,
      guests: 2,
      bed: 'Queen Bed',
      size: '32 m²',
      feature: 'Garden View',
      desc: 'Peaceful garden view, perfect for couples.',
      img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    },
    {
      id: 3,
      name: 'Family Room',
      price: 2950,
      guests: 4,
      bed: '2 Double Beds',
      size: '48 m²',
      feature: 'Family Lounge',
      desc: 'Spacious room for the whole family.',
      img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    },
  ]

  return (
    <>
      {/* Navbar is now separate */}
      <Navbar onNavigate={setScreen} onLogin={() => setScreen('dashboard')} />

      {screen === 'home' && (
        <Home
          rooms={rooms}
          onView={(room) => {
            setSelectedRoom(room)
            setScreen('details')
          }}
        />
      )}
      {screen === 'details' && (
        <RoomDetails
          room={selectedRoom || rooms[0]}
          onBack={() => setScreen('home')}
          onChoose={() => setScreen('booking')}
        />
      )}
      {screen === 'booking' && (
        <Booking
          room={selectedRoom || rooms[0]}
          onConfirm={(data) => {
            setBooking(data)
            setScreen('confirmation')
          }}
        />
      )}
      {screen === 'confirmation' && (
        <Confirmation booking={booking} onHome={() => setScreen('home')} />
      )}
      {screen === 'dashboard' && <Dashboard onNew={() => setScreen('booking')} />}
      {screen === 'rooms' && <RoomManagement />}
      {screen === 'checkout' && <Checkout />}

      <footer className="footer">
        12 Beach Road, Sea Point, Cape Town | +27 12 345 6789 | info@vhotel.co.za
        <br />© 2026 V Hotel. All rights reserved.
      </footer>
    </>
  )
}
