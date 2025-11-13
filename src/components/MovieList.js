// ✅ Composant pour afficher une liste de films
import MovieCard from "./MovieCard";
// ✅ MovieList reçoit un tableau de films et les affiche
const MovieList = ({ movies }) => {
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center"
    }}>
      {movies.map((movie) => (
        //✅ Utilisation de MovieCard pour chaque film
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
