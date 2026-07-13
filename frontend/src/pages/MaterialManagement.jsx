import { useState, useEffect } from 'react';
import { Settings2, Plus, Trash2 } from 'lucide-react';
import { getMaterials, createMaterial, deleteMaterial } from '../services/materialService';

export default function MaterialManagement() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newMaterial, setNewMaterial] = useState({ name: '', unit: 'kg', description: '' });

  const fetchMaterials = () => {
    getMaterials()
      .then(res => { setMaterials(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  };

  useEffect(() => { fetchMaterials(); }, []);

  const handleCreate = (e) => {
    e.preventDefault();
    createMaterial(newMaterial)
      .then(() => { setNewMaterial({ name: '', unit: 'kg', description: '' }); fetchMaterials(); })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce matériau ?')) {
      deleteMaterial(id)
        .then(() => fetchMaterials())
        .catch(() => alert('Impossible de supprimer ce matériau, il est probablement utilisé dans des dépôts.'));
    }
  };

  if (loading) return <div className="loading">Chargement des matériaux...</div>;

  return (
    <div>
      <div className="header-action">
        <h1>Gestion des Matériaux</h1>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>Ajouter un nouveau matériau</h2>
        <form onSubmit={handleCreate} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
            <label className="form-label">Nom</label>
            <input type="text" className="form-control" value={newMaterial.name}
              onChange={e => setNewMaterial({ ...newMaterial, name: e.target.value })} required />
          </div>
          <div className="form-group" style={{ width: '150px', marginBottom: 0 }}>
            <label className="form-label">Unité (kg, L, etc.)</label>
            <input type="text" className="form-control" value={newMaterial.unit}
              onChange={e => setNewMaterial({ ...newMaterial, unit: e.target.value })} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ height: '42px' }}>
            <Plus size={18} /> Ajouter
          </button>
        </form>
      </div>

      <div className="card table-container">
        <table className="table">
          <thead>
            <tr><th>Nom</th><th>Unité</th><th>Description</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {materials.map(mat => (
              <tr key={mat.id}>
                <td><strong>{mat.name}</strong></td>
                <td>{mat.unit}</td>
                <td>{mat.description || '-'}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(mat.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
