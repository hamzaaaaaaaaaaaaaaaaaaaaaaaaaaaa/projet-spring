import api from './api';

/** Liste de tous les types de matériaux */
export const getMaterials = () => api.get('/materials');

/** Créer un nouveau type de matériau (admin) */
export const createMaterial = (data) => api.post('/materials', data);

/** Modifier un matériau (admin) */
export const updateMaterial = (id, data) => api.put(`/materials/${id}`, data);

/** Supprimer un matériau (admin) */
export const deleteMaterial = (id) => api.delete(`/materials/${id}`);
