import { useEffect, useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import RoomDetails from './Components/RoomDetails'
import Booking from './Components/Booking'
import Confirmation from './Components/Confirmation'
import Dashboard from './Components/Dashboard'
import RoomManagement from './Components/RoomManagement'
import Checkout from './Components/Checkout'
import img1 from './assets/Images/img1.png'
import img2 from './assets/Images/img2.png'
import img3 from './assets/Images/img3.png'
import img4 from './assets/Images/img4.png'
import './App.css'

export default function App() {
  const getRoute = () => window.location.hash.replace(/^#\/?/, '') || 'home'
  const [screen, setScreen] = useState(getRoute)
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
      img: img1,
    },
    {
      id: 2,
      name: 'Garden Suite',
      price: 1850,
      guests: 2,
      bed: 'Queen Bed',
      size: '32 m²',
      feature: 'Garden View',
      desc: 'Peaceful garden view, perfect for couples.',
      img: img2,
    },
    {
      id: 3,
      name: 'Family Suite',
      price: 2950,
      guests: 4,
      bed: '2 Double Beds',
      size: '48 m²',
      feature: 'Family Lounge',
      desc: 'Spacious room for the whole family.',
      img: img3,
    },
    {
      id: 4,
      name: 'Ocean Terrace',
      price: 3250,
      guests: 3,
      bed: 'King Bed',
      size: '54 m²',
      feature: 'Private Terrace',
      desc: 'A spacious retreat with a private ocean-facing terrace.',
      img: img4,
    },
  ]

  const navigate = (page) => {
    window.location.hash = `/${page}`
  }

  useEffect(() => {
    const handleRouteChange = () => setScreen(getRoute())
    window.addEventListener('hashchange', handleRouteChange)
    if (!window.location.hash) window.location.hash = '/home'
    return () => window.removeEventListener('hashchange', handleRouteChange)
  }, [])

  const routeName = screen.split('/')[0]

  return (
    <>
      <Navbar onNavigate={navigate} onLogin={() => navigate('dashboard')} />

      {routeName === 'home' && (
        <Home
          rooms={rooms}
          heroImage={img1}
          onView={(room) => {
            setSelectedRoom(room)
            navigate(`details/${room.id}`)
          }}
        />
      )}
      {routeName === 'details' && (
        <RoomDetails
          room={
            selectedRoom ||
            rooms.find((room) => room.id === Number(screen.split('/')[1])) ||
            rooms[0]
          }
          onBack={() => navigate('home')}
          onChoose={() => navigate('booking')}
        />
      )}
      {routeName === 'booking' && (
        <Booking
          room={selectedRoom || rooms[0]}
          onConfirm={(data) => {
            setBooking(data)
            navigate('confirmation')
          }}
        />
      )}
      {routeName === 'confirmation' && (
        <Confirmation booking={booking} onHome={() => navigate('home')} />
      )}
      {routeName === 'dashboard' && <Dashboard onNew={() => navigate('booking')} />}
      {routeName === 'rooms' && <RoomManagement />}
      {routeName === 'checkout' && <Checkout />}

    </>
  )
}
