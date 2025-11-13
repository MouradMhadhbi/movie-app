// ✅ Importation de useState depuis React
import { useState } from "react";
// ✅ Importation des données de films
import { moviesData } from "./data/MovieData";
// ✅ Importation des composants enfants
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
// ✅ Importation de la feuille de style
import "./App.css";
import AddMovie from "./AddMovie/AddMovie";
function App() {
  // ✅ État pour la liste des films
  const [movies, setMovies] = useState(moviesData);
  // ✅ État pour le filtre de titre
  const [titleFilter, setTitleFilter] = useState("");
  // ✅ État pour le filtre de note
  const [rateFilter, setRateFilter] = useState(1);
  // ✅ Fonction pour ajouter un film via des prompts
  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };
  // ✅ Filtrage dynamique selon le titre et la note
  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      m.note >= rateFilter
  );
  return (
    <div className="app-container">
      {/* ✅ Titre principal */}
      <h1 className="title">🎬 Movie App </h1>
      {/* ✅ Composant de filtrage */}
      <Filter
        titleFilter={titleFilter}
        rateFilter={rateFilter}
        setTitleFilter={setTitleFilter}
        setRateFilter={setRateFilter}
      />
      {/* ✅ Bouton pour ajouter un film */}
      <AddMovie addMovie={addMovie} />
      {/* ✅ Liste filtrée */}
      <MovieList movies={filteredMovies} />
    </div>
  );
}
// ✅ Exportation du composant principal
export default App;
