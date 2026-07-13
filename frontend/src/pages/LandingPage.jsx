import { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Recycle } from 'lucide-react';
import AuthContext from '../context/AuthContext';

export default function LandingPage() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--bg-color)',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: '2rem' }}>
        <Recycle size={64} color="var(--primary)" />
      </div>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
        Bienvenue sur EcoCenter
      </h1>
      <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '3rem' }}>
        La solution complète pour gérer vos dépôts de recyclage, suivre vos statistiques et participer à la préservation de l'environnement.
      </p>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <Link to="/login" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
          Se Connecter
        </Link>
        <Link to="/register" className="btn" style={{ padding: '1rem 2rem', fontSize: '1.125rem', backgroundColor: 'var(--surface)', border: '1px solid #D1D5DB' }}>
          Créer un compte
        </Link>
      </div>
    </div>
  );
}
