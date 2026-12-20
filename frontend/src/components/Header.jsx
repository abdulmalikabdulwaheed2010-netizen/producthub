import { useState } from 'react';
import { Package, Bell, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../services/productService';

function Header() {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-brand">
        <Package size={28} />
        <h2>ProductHub</h2>
      </div>

      <div className="header-actions">

        <div className="header-menu">
          <button
            className="icon-button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            aria-label="Notifications"
          >
            <Bell size={21} />
          </button>

          {showNotifications && (
            <div className="dropdown-menu">
              <strong>Notifications</strong>
              <p>No new notifications.</p>
            </div>
          )}
        </div>

        <div className="header-menu">
          <button
            className="profile-button"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
          >
            <User size={20} />
            <span>Administrator</span>
          </button>

          {showProfile && (
            <div className="dropdown-menu">
              <strong>Administrator</strong>
              <p>Role: Admin</p>
            </div>
          )}
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>

      </div>
    </header>
  );
}

export default Header;