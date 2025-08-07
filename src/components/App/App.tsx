// import { useState } from "react";
// import MovieGrid from "../MovieGrid/MovieGrid";
// import ErrorMessage from "../ErrorMessage/ErrorMessage";
// import Loader from "../Loader/Loader";
// import SearchBar from "../SearchBar/SearchBar";
// import MovieModal from "../MovieModal/MovieModal";
// import toast, { Toaster } from 'react-hot-toast';
// import type { Movie } from "../../types/movie";
// import { fetchMovies } from "../../services/movieService";
// import ReactPaginate from "react-paginate";
// import { keepPreviousData, useQuery } from "@tanstack/react-query";


// export default function App() {
//   const [movies, setMovies] = useState<Movie[]>([]);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [isError, setIsError] = useState(false);
// //   const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

// const [currentPage, setCurrentPage] =useState(1);
// const queryData=useQuery({
//     queryKey:["movies", query, currentPage],
//     queryFn:()=>fetchMovies(queryData, currentPage),
//     enabled: query!=="",
//     placeholderData: keepPreviousData,
// })

// const totalPages=data?.nbPages?? 0;

//   const handleSearch = async (query: string) => {
//       setMovies([]);
//       setIsLoading(true);
//       setIsError(false);
//       const data = await fetchMovies(query); 
      
//       if (data.length === 0) {
//       toast("No movies found for your request.");

//   };

// //   const handleSelectMovie = (movie: Movie) => {
// //     setSelectedMovie(movie);
// //   };

//   return (
//     <>
//       <Toaster position="top-center" />
//       <SearchBar onSubmit={handleSearch} />
//       {isLoading && <Loader />}
//       {isError && <ErrorMessage />}
//       {movies.length > 0 && (
//         <MovieGrid movies={movies} onSelect={handleSelectMovie} />
//       )}
//       {selectedMovie && (
//         <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
//       )}

// <ReactPaginate pageCount={totalPages}
// pageRangeDisplayed={5}
// marginPagesDisplayed={1}
// onPageChange={({ selected }) => setPage(selected + 1)}
// forcePage={page - 1}
// containerClassName={css.pagination}
// activeClassName={css.active}
// nextLabel="→"
// previousLabel="←"
// />


//     </>
//   );

  
  
// }

import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import toast, { Toaster } from "react-hot-toast";

import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";

import css from "./App.module.css";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const {
    data,
    isLoading,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["movies", searchQuery, currentPage],
    queryFn: () => fetchMovies(searchQuery, currentPage),
    enabled: searchQuery.trim() !== "",
    placeholderData: keepPreviousData,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  if (data?.results.length === 0 && !isLoading && searchQuery) {
    toast("No movies found for your request.");
  }

  return (
    <>
      <Toaster position="top-center" />
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {data && data.results.length > 0 && (
        <>
          <MovieGrid movies={data.results} onSelect={handleSelectMovie} />
          {data.total_pages > 1 && (
            <ReactPaginate
              pageCount={data.total_pages}
              pageRangeDisplayed={5}
              marginPagesDisplayed={1}
              onPageChange={({ selected }) => setCurrentPage(selected + 1)}
              forcePage={currentPage - 1}
              containerClassName={css.pagination}
              activeClassName={css.active}
              nextLabel="→"
              previousLabel="←"
            />
          )}
        </>
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
      {isFetching && !isLoading && <Loader />}
    </>
  );
}
