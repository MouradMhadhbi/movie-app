// ✅ Composant pour afficher les détails d'un film
const MovieCard = ({ movie }) => {
  return (
    // ✅ Affichage des détails du film
    <div className="card-container">
      {/* // ✅ Affiche du film */}
      <img className="card-img" src={movie.posterURL} alt={movie.title} />
      {/* // ✅ Titre du film */}

      <h3 className="card-title">{movie.title}</h3>
      {/* // ✅ Description du film */}

      <p className="card-desc">{movie.description}</p>
      {/* // ✅ Note du film */}

      <p className="card-note">⭐ {movie.note}/5</p>
    </div>
  );
};
// ✅ Exportation du composant
export default MovieCard;
