import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Leaf } from 'lucide-react';
import { getMaterials } from '../services/materialService';
import { createDeposit } from '../services/depositService';
import { calcCO2Saved } from '../utils/ecoCalculator';

const MATERIAL_ICONS = {
  'Papier': '📄', 'Carton': '📦', 'Plastique': '♻️',
  'Verre': '🔮', 'Metal': '⚙️', 'Electronique': '💻', 'Textile': '👕', 'Organique': '🌿',
};

export default function DepositForm() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ material_type: '', quantity: '', notes: '' });
  const [selectedMat, setSelectedMat] = useState(null);

  useEffect(() => {
    getMaterials().then(res => setMaterials(res.data)).catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'material_type') {
      setSelectedMat(materials.find(m => m.id === Number(value)) || null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createDeposit(formData);
      navigate('/deposits');
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la création du dépôt.');
    }
    setSubmitting(false);
  };

  const ecoImpact = formData.quantity ? calcCO2Saved(formData.quantity) : null;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <button onClick={() => navigate('/deposits')} className="btn"
          style={{ padding: '0.5rem', background: 'var(--surface)', border: '1px solid #E5E7EB', borderRadius: 'var(--radius-md)' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ marginBottom: '0.15rem' }}>Nouveau Dépôt</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Enregistrez votre contribution au recyclage</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1.5rem', alignItems: 'start', flexWrap: 'wrap' }}>
        <div className="card" style={{ maxWidth: 600 }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Type de Matériau <span style={{ color: 'var(--danger)' }}>*</span></label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.75rem', marginBottom: '0.5rem' }}>
                {materials.map(mat => (
                  <div key={mat.id}
                    onClick={() => { setFormData(p => ({ ...p, material_type: mat.id })); setSelectedMat(mat); }}
                    style={{
                      border: `2px solid ${formData.material_type === mat.id ? 'var(--primary)' : '#E5E7EB'}`,
                      borderRadius: 'var(--radius-md)', padding: '0.75rem', textAlign: 'center',
                      cursor: 'pointer', background: formData.material_type === mat.id ? 'rgba(16,185,129,0.08)' : 'white',
                      transition: 'all 0.2s', userSelect: 'none',
                    }}>
                    <div style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{MATERIAL_ICONS[mat.name] || '♻️'}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: formData.material_type === mat.id ? 'var(--primary)' : 'var(--text-main)' }}>{mat.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({mat.unit})</div>
                  </div>
                ))}
              </div>
              <select name="material_type" value={formData.material_type} onChange={handleChange} required style={{ display: 'none' }}>
                <option value=""></option>
                {materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Quantité {selectedMat ? <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({selectedMat.unit})</span> : ''} <span style={{ color: 'var(--danger)' }}>*</span>
              </label>
              <input type="number" step="0.1" min="0.1" name="quantity" className="form-control"
                placeholder="Ex: 5.5" value={formData.quantity} onChange={handleChange} required
                style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)' }} />
            </div>

            <div className="form-group">
              <label className="form-label">Notes <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optionnel)</span></label>
              <textarea name="notes" className="form-control" rows="3"
                placeholder="Commentaires, lieu de collecte, etc." value={formData.notes} onChange={handleChange} />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button type="submit" className="btn btn-primary" disabled={submitting}
                style={{ flex: 1, padding: '0.875rem', fontSize: '1rem', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
                <Save size={18} /> {submitting ? 'Enregistrement…' : 'Enregistrer le Dépôt'}
              </button>
              <button type="button" className="btn" onClick={() => navigate('/deposits')}
                style={{ padding: '0.875rem 1.5rem', background: '#F3F4F6' }}>
                Annuler
              </button>
            </div>
          </form>
        </div>

        <div style={{ minWidth: 220 }}>
          <div className="card" style={{ background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', border: '1px solid #bbf7d0', textAlign: 'center', padding: '1.5rem' }}>
            <Leaf size={36} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
            <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Impact Écologique</div>
            {ecoImpact ? (
              <>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>~{ecoImpact} kg</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>de CO₂ économisé</div>
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Saisissez une quantité pour voir votre impact.</p>
            )}
          </div>

          {selectedMat && (
            <div className="card" style={{ marginTop: '1rem', padding: '1.25rem', background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', border: '1px solid #bfdbfe' }}>
              <div style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '0.5rem' }}>{MATERIAL_ICONS[selectedMat.name] || '♻️'}</div>
              <div style={{ textAlign: 'center', fontWeight: 700, color: '#1D4ED8' }}>{selectedMat.name}</div>
              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Unité : {selectedMat.unit}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
