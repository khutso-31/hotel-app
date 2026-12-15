export default function Navbar({ onNavigate, onLogin }) {
  return (
    <header className="header">
      <div className="logo" onClick={() => onNavigate('home')}>
        {' '}
        V <span> HOTEL</span>
      </div>

      <nav>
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

      <button className="btn" onClick={onLogin}>
        Login/Admin
      </button>
    </header>
  )
}
