import $axios from "../../../api/axiosInterceptor";
import $api from "../../../api/endpoint";

export const getMovie = async () => {
  return await $axios.get($api("get_movies"));
};

export const getMovieDetails = async (id: string) => {
  return await $axios.get(`${$api("get_single_movie")}/${id}`);
};
