import logo from '../assets/Images/img5.png'

export default function Navbar({ onNavigate, onLogin }) {
  return (
    <header className="header">
      <button className="logo" onClick={() => onNavigate('home')} aria-label="V Hotel home">
        <img className="logo-image" src={logo} alt="" />
      </button>

      <nav className="site-nav" aria-label="Main navigation">
        <button className="nav-link" onClick={() => onNavigate('home')}>
          Home
        </button>
        <button className="nav-link" onClick={() => onNavigate('dashboard')}>
          Admin
        </button>
        <button className="nav-link" onClick={() => onNavigate('rooms')}>
          Room Management
        </button>
        <button className="nav-link" onClick={() => onNavigate('checkout')}>
          Checkout
        </button>
      </nav>

      <button className="btn nav-admin" onClick={onLogin}>
        Login/Admin
      </button>
    </header>
  )
}
