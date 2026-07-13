/**
 * Calcule le CO₂ économisé en kg à partir d'une quantité de matériau recyclé.
 * Taux moyen simplifié : 0.5 kg CO₂ économisé par kg recyclé.
 * @param {number} quantityKg - Quantité de matériau en kg
 * @returns {string} - Impact arrondi à 1 décimale (ex: "11.3")
 */
export const calcCO2Saved = (quantityKg) =>
  (Number(quantityKg) * 0.5).toFixed(1);

/**
 * Calcule le total d'une liste de dépôts.
 * @param {Array} deposits - Tableau de dépôts avec propriété `quantity`
 * @returns {number} - Somme totale
 */
export const calcTotalQuantity = (deposits) =>
  deposits.reduce((sum, d) => sum + Number(d.quantity), 0);
