import { useState, useEffect, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Recycle, PlusCircle, Settings, Bell, LogOut } from 'lucide-react';
import AuthContext from '../../context/AuthContext';
import { getNotifications } from '../../services/notificationService';

export default function Sidebar() {
  const { user, logoutUser } = useContext(AuthContext);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = () => {
    getNotifications()
      .then(res => {
        const unread = res.data.filter(n => !n.is_read).length;
        setUnreadCount(unread);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Recycle size={28} color="var(--primary)" />
        <span>EcoCenter</span>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/deposits" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <Recycle size={20} />
            <span>Mes Dépôts</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/deposits/new" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <PlusCircle size={20} />
            <span>Nouveau Dépôt</span>
          </NavLink>
        </li>
        {user?.is_staff && (
          <li>
            <NavLink to="/materials" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <Settings size={20} />
              <span>Matériaux (Admin)</span>
            </NavLink>
          </li>
        )}
        <li>
          <NavLink
            to="/notifications"
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Bell size={20} />
              <span>Notifications</span>
            </div>
            {unreadCount > 0 && (
              <span style={{
                backgroundColor: 'var(--danger)',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                padding: '2px 8px',
                borderRadius: '99px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {unreadCount}
              </span>
            )}
          </NavLink>
        </li>
        <li style={{ marginTop: 'auto', paddingTop: '1rem' }}>
          <button
            onClick={logoutUser}
            className="nav-link"
            style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', color: 'var(--danger)' }}
          >
            <LogOut size={20} />
            <span>Se déconnecter</span>
          </button>
        </li>
      </ul>
    </div>
  );
}
