import { useEffect, useState } from "react";
import type { IMovie } from "../../Modules/Home/Models/MovieModel";
import { Link, useParams } from "react-router-dom";
import { MovieService } from "../../Modules/Home/Services/MovieService";
import Loader from "./Loader";

const MovieDetails = () => {
  const { id } = useParams<string>();
  const [movie, setMovie] = useState<IMovie>({} as IMovie);
  const [loading, setLoading] = useState<boolean>(false);
  const getData = async () => {
    setLoading(true);
    try {
      if (id) {
        const res = await MovieService.MovieDetails(id);
        setMovie(res);
        console.log(res, "res");
      }
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="movieDetails">
      <div className="container">
        <div className="row">
          <div className="leftSide">
            <img
              src={`${import.meta.env.VITE_IMAGE_URL}/${movie.poster_path}`}
              alt={movie.original_title}
            />
          </div>
          <div className="rightSide">
            <h2 className="carTitle">{movie?.original_title}</h2>
            <p className="carDetails">{movie?.overview}</p>
            <p className="carDetails">Release date: {movie?.release_date}</p>
            <p className="carPrice">IMDB score: {movie?.vote_average}</p>
            <Link className="addBtn" to={movie?.homepage} target="_blank">
              Buy a movie
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MovieDetails;
