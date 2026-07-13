import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { requestPasswordReset, confirmPasswordReset } from '../services/authService';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('email'); // 'email' | 'code' | 'done'
  const [code, setCode] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [devCode, setDevCode] = useState('');

  const handleRequestCode = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await requestPasswordReset(email);
      setDevCode(res.data.dev_code || '');
      setStep('code');
    } catch (err) {
      setError(err.response?.data?.error || "Erreur lors de l'envoi du code.");
    }
    setLoading(false);
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    setError('');
    if (newPwd !== confirmPwd) { setError('Les mots de passe ne correspondent pas.'); return; }
    if (newPwd.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères.'); return; }
    setLoading(true);
    try {
      await confirmPasswordReset(email, code, newPwd);
      setSuccess('Mot de passe réinitialisé avec succès ! Vous pouvez maintenant vous connecter.');
      setStep('done');
    } catch (err) {
      setError(err.response?.data?.error || 'Code invalide ou expiré.');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)', padding: '2rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'rgba(16,185,129,0.12)', marginBottom: '1rem' }}>
            <Mail size={32} color="var(--primary)" />
          </div>
          <h2 style={{ color: 'var(--text-main)', marginBottom: '0.4rem' }}>
            {step === 'email' && 'Mot de passe oublié ?'}
            {step === 'code' && 'Vérification du code'}
            {step === 'done' && '✅ Terminé !'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {step === 'email' && 'Entrez votre email et nous vous enverrons un code de réinitialisation.'}
            {step === 'code' && `Un code à 6 chiffres a été envoyé à ${email}.`}
            {step === 'done' && 'Votre mot de passe a été mis à jour avec succès.'}
          </p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', marginBottom: '1rem', color: 'var(--danger)', fontSize: '0.875rem' }}>
            ❌ {error}
          </div>
        )}
        {success && (
          <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', marginBottom: '1rem', color: 'var(--primary)', fontSize: '0.875rem' }}>
            {success}
          </div>
        )}
        {devCode && (
          <div style={{ background: '#FEF9C3', border: '1px solid #FDE047', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.875rem', textAlign: 'center' }}>
            🛠️ <strong>Mode Développement</strong><br />
            Votre code : <span style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.2em', color: '#92400E' }}>{devCode}</span>
          </div>
        )}

        {step === 'email' && (
          <form onSubmit={handleRequestCode}>
            <div className="form-group">
              <label className="form-label">Adresse Email</label>
              <input type="email" className="form-control" placeholder="exemple@email.com"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary"
              style={{ width: '100%', padding: '0.875rem', marginTop: '0.5rem', fontSize: '1rem' }} disabled={loading}>
              <Send size={18} /> {loading ? 'Envoi en cours…' : 'Envoyer le code'}
            </button>
          </form>
        )}

        {step === 'code' && (
          <form onSubmit={handleConfirm}>
            <div className="form-group">
              <label className="form-label">Code de vérification</label>
              <input type="text" className="form-control" placeholder="● ● ● ● ● ●" maxLength={6}
                value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ''))} required
                style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.3em', textAlign: 'center' }} />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Entrez le code à 6 chiffres reçu par email. Valide 15 minutes.</p>
            </div>
            <div className="form-group">
              <label className="form-label">Nouveau mot de passe</label>
              <input type="password" className="form-control" placeholder="Minimum 6 caractères"
                value={newPwd} onChange={e => setNewPwd(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Confirmer le mot de passe</label>
              <input type="password" className="form-control" placeholder="Répétez le mot de passe"
                value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary"
              style={{ width: '100%', padding: '0.875rem', marginTop: '0.5rem', fontSize: '1rem' }} disabled={loading}>
              {loading ? 'Vérification…' : '🔒 Réinitialiser le mot de passe'}
            </button>
            <button type="button" onClick={() => { setStep('email'); setError(''); setDevCode(''); }}
              style={{ marginTop: '0.75rem', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', width: '100%', fontSize: '0.875rem' }}>
              ← Changer l'email
            </button>
          </form>
        )}

        {step === 'done' && (
          <Link to="/login" className="btn btn-primary" style={{ display: 'flex', justifyContent: 'center', padding: '0.875rem', fontSize: '1rem' }}>
            Se connecter maintenant →
          </Link>
        )}

        {step !== 'done' && (
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
            <Link to="/login" style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <ArrowLeft size={14} /> Retour à la connexion
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
