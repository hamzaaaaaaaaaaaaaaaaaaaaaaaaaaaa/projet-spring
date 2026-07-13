import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Package, Recycle, Bell, PlusCircle, TrendingUp, Award, ArrowRight } from 'lucide-react';
import AuthContext from '../context/AuthContext';
import { getStatistics, getDeposits } from '../services/depositService';
import { getNotifications } from '../services/notificationService';
import { formatDate } from '../utils/dateFormatter';
import { calcTotalQuantity } from '../utils/ecoCalculator';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#F97316'];
const MATERIAL_ICONS = { 'Papier': '📄', 'Plastique': '♻️', 'Verre': '🔮', 'Métal': '⚙️', 'Carton': '📦' };

export default function Dashboard() {
  const [stats, setStats] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, depositsRes, notifRes] = await Promise.all([
          getStatistics(),
          getDeposits(),
          getNotifications(),
        ]);
        setStats(statsRes.data);
        setDeposits(depositsRes.data);
        setNotifications(notifRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ width: 48, height: 48, border: '4px solid var(--primary)', borderTop: '4px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ color: 'var(--text-muted)' }}>Chargement du tableau de bord...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const totalQty = calcTotalQuantity(stats.map(s => ({ quantity: s.total_quantity })));
  const unreadNotifs = notifications.filter(n => !n.is_read).length;
  const recentDeposits = deposits.slice(0, 5);
  const barData = stats.map(s => ({ name: s.material_name, Quantité: s.total_quantity }));
  const pieData = stats.filter(s => s.total_quantity > 0).map(s => ({ name: s.material_name, value: Number(s.total_quantity) }));

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem' }}>Bonjour, {user?.username} 👋</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Voici un aperçu de votre activité de recyclage.</p>
        </div>
        <Link to="/deposits/new" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }}>
          <PlusCircle size={18} /> Nouveau Dépôt
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
        <div className="card stat-card" style={{ borderLeft: '4px solid var(--primary)', background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="stat-title">Total Recyclé</div>
              <div className="stat-value" style={{ color: 'var(--primary)' }}>{totalQty.toFixed(1)} kg</div>
            </div>
            <div style={{ background: 'var(--primary)', borderRadius: '50%', padding: '0.75rem', display: 'flex' }}>
              <Recycle size={24} color="white" />
            </div>
          </div>
        </div>

        <div className="card stat-card" style={{ borderLeft: '4px solid var(--secondary)', background: 'linear-gradient(135deg, #eff6ff, #dbeafe)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="stat-title">Mes Dépôts</div>
              <div className="stat-value" style={{ color: 'var(--secondary)' }}>{deposits.length}</div>
            </div>
            <div style={{ background: 'var(--secondary)', borderRadius: '50%', padding: '0.75rem', display: 'flex' }}>
              <Package size={24} color="white" />
            </div>
          </div>
        </div>

        <div className="card stat-card" style={{ borderLeft: '4px solid var(--warning)', background: 'linear-gradient(135deg, #fffbeb, #fef3c7)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="stat-title">Matériaux Différents</div>
              <div className="stat-value" style={{ color: 'var(--warning)' }}>{stats.filter(s => s.total_quantity > 0).length}</div>
            </div>
            <div style={{ background: 'var(--warning)', borderRadius: '50%', padding: '0.75rem', display: 'flex' }}>
              <TrendingUp size={24} color="white" />
            </div>
          </div>
        </div>

        <div className="card stat-card" style={{ borderLeft: '4px solid var(--danger)', background: 'linear-gradient(135deg, #fef2f2, #fee2e2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="stat-title">Notifications Non Lues</div>
              <div className="stat-value" style={{ color: 'var(--danger)' }}>{unreadNotifs}</div>
            </div>
            <div style={{ background: 'var(--danger)', borderRadius: '50%', padding: '0.75rem', display: 'flex' }}>
              <Bell size={24} color="white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <TrendingUp size={20} color="var(--primary)" />
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Quantités par Matériau (kg)</h2>
          </div>
          {barData.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 0' }}>
              Aucune donnée. <Link to="/deposits/new" style={{ color: 'var(--primary)' }}>Ajouter un dépôt</Link>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => [`${val} kg`, 'Quantité']} />
                <Bar dataKey="Quantité" radius={[6, 6, 0, 0]}>
                  {barData.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Award size={20} color="var(--secondary)" />
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Répartition des Matériaux</h2>
          </div>
          {pieData.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 0' }}>Aucune donnée.</div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={90} dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`} labelLine={false}>
                  {pieData.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(val) => [`${val} kg`, 'Quantité']} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Recent Deposits */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Package size={20} color="var(--primary)" />
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Derniers Dépôts</h2>
          </div>
          <Link to="/deposits" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem' }}>
            Voir tout <ArrowRight size={16} />
          </Link>
        </div>
        {recentDeposits.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
            <Recycle size={40} color="#D1D5DB" style={{ marginBottom: '0.5rem' }} />
            <p>Aucun dépôt encore. <Link to="/deposits/new" style={{ color: 'var(--primary)', fontWeight: 600 }}>Créer votre premier dépôt</Link></p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr><th>Date</th><th>Matériau</th><th>Quantité</th><th>Utilisateur</th></tr>
              </thead>
              <tbody>
                {recentDeposits.map(deposit => (
                  <tr key={deposit.id}>
                    <td style={{ fontWeight: 500 }}>{formatDate(deposit.date)}</td>
                    <td>
                      <span className="badge badge-success" style={{ fontSize: '0.8rem' }}>
                        {MATERIAL_ICONS[deposit.material_type_detail?.name] || '♻️'} {deposit.material_type_detail?.name || 'Inconnu'}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{deposit.quantity} {deposit.material_type_detail?.unit || 'kg'}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{deposit.user_detail?.username || 'Vous'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
