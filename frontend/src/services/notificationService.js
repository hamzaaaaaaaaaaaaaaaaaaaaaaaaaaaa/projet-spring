import api from './api';

/** Liste des notifications */
export const getNotifications = () => api.get('/notifications');

/** Marquer une notification comme lue */
export const markAsRead = (id) => api.patch(`/notifications/${id}/read`);

/** Supprimer une notification */
export const deleteNotification = (id) => api.delete(`/notifications/${id}`);
