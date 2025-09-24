import { useEffect, useState } from "react";
import { MovieService } from "../Services/MovieService";
import type { IMovie } from "../Models/MovieModel";
import Card from "../../../assets/components/Card";
import Loader from "../../../assets/components/Loader";

function Home() {
  const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState<boolean>(false);

  const getData = async () => {
    setLoading(true);
    try {
      const movieList = await MovieService.MovieList();
      setMovies(movieList);
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (movies.length === 0) getData();
  }, [movies]);

   if (loading) {
    return <Loader />;
  }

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
