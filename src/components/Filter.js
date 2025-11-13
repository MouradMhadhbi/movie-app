// ✅ Composant pour filtrer les films par titre et note
import React from "react";

const Filter = ({ titleFilter, rateFilter, setTitleFilter, setRateFilter }) => {
  // ✅ Fonction pour cliquer sur une étoile
  const handleStarClick = (value) => {
    // Si on clique sur la même note → réinitialiser à 0
    if (rateFilter === value) {
      setRateFilter(0);
    } else {
      setRateFilter(value);
    }
  };

  return (
    <div className="filter-container">

      {/* ✅ Filtre par titre */}
      <input
        className="filter-input"
        type="text"
        placeholder="Rechercher un film..."
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      {/* ✅ Filtre par étoiles */}
      <div className="star-filter">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => handleStarClick(star)}
            style={{
              cursor: "pointer",
              fontSize: "28px",
              color: star <= rateFilter ? "gold" : "gray",
              marginRight: "5px",
            }}
          >
            ★
          </span>
        ))}
      </div>

    </div>
  );
};

export default Filter;
