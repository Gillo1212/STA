// client/src/utils/format.js

export const formatDate = (dateString, opts) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', opts || { day: 'numeric', month: 'long', year: 'numeric' });
};

export const formatDateShort = (dateString) =>
  formatDate(dateString, { day: '2-digit', month: 'short', year: 'numeric' });

// Type d'une catégorie -> classe de badge (.badge-culture, etc.)
export const badgeClass = (type) => {
  switch (type) {
    case 'culture': return 'badge-culture';
    case 'nature': return 'badge-nature';
    case 'gastronomie': return 'badge-gastronomie';
    case 'artisanat': return 'badge-artisanat';
    default: return 'badge-culture';
  }
};

// Prix en francs CFA (XOF) - devise du Sénégal. Ex. 25000 -> "25 000 FCFA"
export const formatPrice = (amount) => {
  if (amount == null) return '';
  return `${Number(amount).toLocaleString('fr-FR')} FCFA`;
};

// Durée en heures -> libellé court. Ex. 3 -> "3 h", 1.5 -> "1 h 30", 8 -> "Journée"
export const formatDuration = (hours) => {
  if (hours == null) return '';
  if (hours >= 8) return 'Journée complète';
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return m ? `${h} h ${m}` : `${h} h`;
};

// Couleur de fond pleine selon le type (cartes catégories)
export const bgByType = (type) => {
  switch (type) {
    case 'culture': return 'bg-culture';
    case 'nature': return 'bg-nature';
    case 'gastronomie': return 'bg-gastronomie';
    case 'artisanat': return 'bg-artisanat';
    default: return 'bg-primary';
  }
};
