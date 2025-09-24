import { useEffect, useState } from "react";
import type { IMovie } from "../../Modules/Home/Models/MovieModel";
import { useParams } from "react-router-dom";
import { MovieService } from "../../Modules/Home/Services/MovieService";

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
  return (
    <div className="carCard">
      <div className="cardImg">
        <img
          src={`${import.meta.env.VITE_IMAGE_URL}/${movie.poster_path}`}
          alt={movie.original_title}
        />
      </div>
      <div className="carInfo">
        <p className="carType">{movie.genre_ids}</p>
        <h4 className="carTitle">{movie.title}</h4>
        <p className="carPrice">${movie.vote_average}</p>
      </div>
    </div>
  );
};

export default MovieDetails;
