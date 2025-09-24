import * as MovieProvider from "../Provider/MovieProvider";

export class MovieService {
  static async MovieList() {
    return await MovieProvider.getMovie().then((res) => {
      return res.data.results;
    });
  }
   static async MovieDetails(id: string) {
    return await MovieProvider.getMovieDetails(id).then((res) => {

      console.log(res.data, "res.data");
      
      return res.data;
    });
  }
}
