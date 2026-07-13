import { useState, useEffect } from 'react';
import { Bell, CheckCircle } from 'lucide-react';
import { getNotifications, markAsRead } from '../services/notificationService';
import { formatDateTime } from '../utils/dateFormatter';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = () => {
    getNotifications()
      .then(res => { setNotifications(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  };

  useEffect(() => { fetchNotifications(); }, []);

  const handleMarkAsRead = (id) => {
    markAsRead(id).then(() => fetchNotifications()).catch(err => console.error(err));
  };

  if (loading) return <div className="loading">Chargement des notifications...</div>;

  return (
    <div>
      <h1>Notifications</h1>
      <div className="card">
        {notifications.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Aucune notification pour le moment.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {notifications.map(notif => (
              <div key={notif.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem',
                backgroundColor: notif.is_read ? 'transparent' : 'rgba(16, 185, 129, 0.05)',
                borderLeft: notif.is_read ? '4px solid transparent' : '4px solid var(--primary)',
                borderRadius: 'var(--radius-md)', border: '1px solid #E5E7EB'
              }}>
                <div style={{ marginTop: '0.25rem' }}>
                  <Bell size={20} color={notif.is_read ? 'var(--text-muted)' : 'var(--primary)'} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem', color: notif.is_read ? 'var(--text-muted)' : 'var(--text-main)' }}>
                    {notif.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{notif.message}</p>
                  <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{formatDateTime(notif.date)}</span>
                </div>
                {!notif.is_read && (
                  <button className="btn" style={{ backgroundColor: 'transparent', color: 'var(--success)' }}
                    onClick={() => handleMarkAsRead(notif.id)} title="Marquer comme lu">
                    <CheckCircle size={20} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
