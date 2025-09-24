import { useEffect, useState } from "react";
import { MovieService } from "../Services/MovieService";
import type { IMovie } from "../Models/MovieModel";
import Card from "../../../assets/components/Card";

function Home() {
  const [movies, setMovies] = useState([]);

  const getData = async () => {
    const movieList = await MovieService.MovieList();
    setMovies(movieList);
  };

  useEffect(() => {
    if (movies.length === 0) getData();
  }, [movies]);

  return (
    <section className="home">
      <div className="container">
        <div className="row">
          <h1>Home</h1>
          <div className="movies">
            {movies.map((movie: IMovie) => (
              <Card {...movie} key={movie.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
