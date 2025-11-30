// Utility function to make authenticated fetch requests to TMDB API
function privateFetch(url, options = {}) {
  if (!import.meta.env.VITE_TMDB_API_KEY) {
    throw new Error("TMDB API key is not set in environment variables");
  }
  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: "Bearer " + import.meta.env.VITE_TMDB_API_KEY,
      ...options.headers,
    },
  });
}
export function tmdbAPIFetchable() {
  return !!import.meta.env.VITE_TMDB_API_KEY;
}

/**
 * The search movie API call to TMDB (with "js types")
 * @param {Record<string, string | number>} options The options to be sent to the TMDB API
 * @returns {Promise<{
 *   page: number;
 *   results: {
 *     adult: boolean;
 *     backdrop_path: string | null;
 *     genre_ids: number[];
 *     id: number;
 *     original_language: string;
 *     original_title: string;
 *     overview: string;
 *     popularity: number;
 *     poster_path: string | null;
 *     release_date: string;
 *     title: string;
 *     video: boolean;
 *     vote_average: number;
 *     vote_count: number;
 *   }[];
 *   total_pages: number;
 *   total_results: number;
 * } | null>} The TMDB API response
 */
export function searchMovies(options = {}) {
  const searchParams = new URLSearchParams(options);

  const url = "https://api.themoviedb.org/3/search/movie?" + searchParams.toString();

  return privateFetch(url, { method: "GET" })
    .then((r) => r.json())
    .catch((error) => {
      console.error("Error fetching discover movies:", error);
      return null;
    });
}

/**
 * The discover movie API call to TMDB (with "js types")
 * @param {Record<string, string | number>} options The options to be sent to the TMDB API
 * @returns {Promise<{
 *   page: number;
 *   results: {
 *     adult: boolean;
 *     backdrop_path: string | null;
 *     genre_ids: number[];
 *     id: number;
 *     original_language: string;
 *     original_title: string;
 *     overview: string;
 *     popularity: number;
 *     poster_path: string | null;
 *     release_date: string;
 *     title: string;
 *     video: boolean;
 *     vote_average: number;
 *     vote_count: number;
 *   }[];
 *   total_pages: number;
 *   total_results: number;
 * } | null>} The TMDB API response
 */
export function discoverMovies(options = {}) {
  const searchParams = new URLSearchParams(options);

  const url = "https://api.themoviedb.org/3/discover/movie?" + searchParams.toString();

  return privateFetch(url, { method: "GET" })
    .then((r) => r.json())
    .catch((error) => {
      console.error("Error fetching discover movies:", error);
      return null;
    });
}
