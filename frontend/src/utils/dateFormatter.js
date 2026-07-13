/**
 * Formate une date ISO en format français lisible.
 * @param {string} dateStr - Chaîne de date ISO (ex: "2026-07-10T18:05:00")
 * @returns {string} - Ex: "10 juil. 2026"
 */
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

/**
 * Formate une date avec l'heure.
 * @param {string} dateStr
 * @returns {string} - Ex: "10 juil. 2026 à 18:05"
 */
export const formatDateTime = (dateStr) =>
  new Date(dateStr).toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
