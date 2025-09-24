import MovieDetails from "../assets/components/MovieDetails";
import Home from "../Modules/Home/View/Home";

const pages = [
  {
    id: "home",
    name: "Home",
    path: "/",
    is_visible: true,
    element: <Home />,
    isOpened: true,
  },
  // {
  //   id: "movie",
  //   name: "Movie",
  //   path: "/movie/",
  //   is_visible: true,
  //   element: <Movie />,
  //   isOpened: false,
  // },
  {
    id: "movieDetails",
    name: "MovieDetails",
    path: "/movie/:id",
    is_visible: true,
    element: <MovieDetails/>,
    isOpened: false,
  },
];

export default pages;
