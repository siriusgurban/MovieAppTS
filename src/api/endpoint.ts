interface IEndpoints {
  [key: string]: string;
}

const endpoints: IEndpoints = {
  get_movies: import.meta.env.VITE_MOVIES_URL,
  get_single_movie: import.meta.env.VITE_SINGLE_MOVIE_URL,
};

const $api = (key: keyof IEndpoints) => {
  return endpoints[key];
};

export default $api;
