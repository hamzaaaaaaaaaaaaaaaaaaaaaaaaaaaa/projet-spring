import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Pencil, Check, X, Package, Search, Filter } from 'lucide-react';
import { getDeposits, deleteDeposit, updateDeposit } from '../services/depositService';
import { getMaterials } from '../services/materialService';
import { formatDate } from '../utils/dateFormatter';

const MATERIAL_ICONS = {
  'Papier': '📄', 'Carton': '📦', 'Plastique': '♻️',
  'Verre': '🔮', 'Metal': '⚙️', 'Electronique': '💻', 'Textile': '👕', 'Organique': '🌿',
};
const BADGE_COLORS = [
  { bg: 'rgba(16,185,129,0.12)', color: '#059669' },
  { bg: 'rgba(59,130,246,0.12)', color: '#2563EB' },
  { bg: 'rgba(245,158,11,0.12)', color: '#D97706' },
  { bg: 'rgba(239,68,68,0.12)', color: '#DC2626' },
  { bg: 'rgba(139,92,246,0.12)', color: '#7C3AED' },
  { bg: 'rgba(6,182,212,0.12)', color: '#0891B2' },
  { bg: 'rgba(249,115,22,0.12)', color: '#EA580C' },
];

export default function DepositList() {
  const [deposits, setDeposits] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterMat, setFilterMat] = useState('');
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchDeposits = () =>
    getDeposits().then(r => { setDeposits(r.data); setLoading(false); })
      .catch(() => setLoading(false));

  useEffect(() => {
    fetchDeposits();
    getMaterials().then(r => setMaterials(r.data));
  }, []);

  const handleDelete = async (id) => {
    setDeleteId(id);
    await deleteDeposit(id);
    setDeleteId(null);
    fetchDeposits();
  };

  const startEdit = (deposit) => {
    setEditId(deposit.id);
    setEditData({ material_type: deposit.material_type, quantity: deposit.quantity, notes: deposit.notes || '' });
  };

  const cancelEdit = () => { setEditId(null); setEditData({}); };

  const saveEdit = async (id) => {
    setSaving(true);
    try {
      await updateDeposit(id, editData);
      setEditId(null);
      fetchDeposits();
    } catch (e) {
      alert('Erreur lors de la modification.');
    }
    setSaving(false);
  };

  const materialColorMap = {};
  materials.forEach((m, i) => { materialColorMap[m.id] = BADGE_COLORS[i % BADGE_COLORS.length]; });

  const filtered = deposits.filter(d => {
    const matName = d.material_type_detail?.name || '';
    const matchSearch = matName.toLowerCase().includes(search.toLowerCase()) ||
      (d.notes || '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filterMat ? d.material_type === Number(filterMat) : true;
    return matchSearch && matchFilter;
  });

  const totalQty = deposits.reduce((s, d) => s + Number(d.quantity), 0);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ width: 40, height: 40, border: '4px solid var(--primary)', borderTop: '4px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      <p style={{ color: 'var(--text-muted)' }}>Chargement…</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem' }}>Mes Dépôts de Recyclage</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {deposits.length} dépôt(s) enregistré(s) — Total : <strong style={{ color: 'var(--primary)' }}>{totalQty.toFixed(1)} kg</strong>
          </p>
        </div>
        <Link to="/deposits/new" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem', boxShadow: '0 4px 14px rgba(16,185,129,0.4)' }}>
          <Plus size={18} /> Nouveau Dépôt
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="form-control" placeholder="Rechercher…" value={search}
            onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
        </div>
        <div style={{ position: 'relative', minWidth: '180px' }}>
          <Filter size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <select className="form-control" value={filterMat} onChange={e => setFilterMat(e.target.value)} style={{ paddingLeft: '2.5rem' }}>
            <option value="">Tous les matériaux</option>
            {materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <Package size={48} color="#D1D5DB" style={{ marginBottom: '0.75rem' }} />
            <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Aucun dépôt trouvé</p>
            <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
              <Link to="/deposits/new" style={{ color: 'var(--primary)', fontWeight: 600 }}>Créez votre premier dépôt →</Link>
            </p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table" style={{ borderCollapse: 'separate', borderSpacing: 0 }}>
              <thead>
                <tr><th>#</th><th>Date</th><th>Matériau</th><th>Quantité</th><th>Notes</th><th style={{ textAlign: 'center' }}>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map((deposit) => {
                  const isEditing = editId === deposit.id;
                  const color = materialColorMap[deposit.material_type] || BADGE_COLORS[0];
                  const icon = MATERIAL_ICONS[deposit.material_type_detail?.name] || '♻️';
                  return (
                    <tr key={deposit.id} style={{ transition: 'background 0.2s', background: isEditing ? 'rgba(16,185,129,0.04)' : undefined }}>
                      <td style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.875rem' }}>#{deposit.id}</td>
                      <td style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{formatDate(deposit.date)}</td>
                      <td>
                        {isEditing ? (
                          <select className="form-control" style={{ padding: '0.4rem 0.6rem', fontSize: '0.875rem', minWidth: 130 }}
                            value={editData.material_type} onChange={e => setEditData({ ...editData, material_type: e.target.value })}>
                            {materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                          </select>
                        ) : (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.3rem 0.75rem', borderRadius: '99px', background: color.bg, color: color.color, fontWeight: 600, fontSize: '0.8rem' }}>
                            {icon} {deposit.material_type_detail?.name || 'Inconnu'}
                          </span>
                        )}
                      </td>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>
                        {isEditing ? (
                          <input type="number" step="0.1" min="0" className="form-control"
                            style={{ padding: '0.4rem 0.6rem', fontSize: '0.875rem', width: 100 }}
                            value={editData.quantity} onChange={e => setEditData({ ...editData, quantity: e.target.value })} />
                        ) : (
                          <>{deposit.quantity} <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.8rem' }}>{deposit.material_type_detail?.unit || 'kg'}</span></>
                        )}
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.875rem', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {isEditing ? (
                          <input type="text" className="form-control" placeholder="Notes…"
                            style={{ padding: '0.4rem 0.6rem', fontSize: '0.875rem' }}
                            value={editData.notes} onChange={e => setEditData({ ...editData, notes: e.target.value })} />
                        ) : (
                          deposit.notes || <span style={{ fontStyle: 'italic', opacity: 0.5 }}>—</span>
                        )}
                      </td>
                      <td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                        {isEditing ? (
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                            <button className="btn btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
                              onClick={() => saveEdit(deposit.id)} disabled={saving}>
                              <Check size={15} /> {saving ? '…' : 'Sauvegarder'}
                            </button>
                            <button className="btn" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', background: '#F3F4F6' }} onClick={cancelEdit}>
                              <X size={15} /> Annuler
                            </button>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                            <button className="btn" title="Modifier"
                              style={{ padding: '0.4rem 0.7rem', background: 'rgba(59,130,246,0.1)', color: '#2563EB', border: 'none' }}
                              onClick={() => startEdit(deposit)}>
                              <Pencil size={15} />
                            </button>
                            <button className="btn btn-danger" title="Supprimer"
                              style={{ padding: '0.4rem 0.7rem', opacity: deleteId === deposit.id ? 0.5 : 1 }}
                              onClick={() => handleDelete(deposit.id)} disabled={deleteId === deposit.id}>
                              <Trash2 size={15} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
