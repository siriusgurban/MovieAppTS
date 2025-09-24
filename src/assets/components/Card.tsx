import { Link } from "react-router-dom";
import type { IMovie } from "../../Modules/Home/Models/MovieModel";

const Card: React.FC<IMovie> = (props) =>  {
  const { original_title, vote_average, release_date, id, poster_path } = props;

  return (
    <div className="movieCard">
      <div className="cardImg">
        <img src={`${import.meta.env.VITE_IMAGE_URL}${poster_path}`} alt={original_title} />
      </div>
      <div className="carInfo">
        <Link className="carTitle" to={`/movie/${id}`}>
          {original_title}
        </Link>
        <p className="carDetails">{release_date}</p>
        <p className="carPrice">{vote_average}</p>
      </div>
    </div>
  );
}

export default Card;
