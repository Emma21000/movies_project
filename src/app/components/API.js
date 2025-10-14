// "use client";
// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import { FiExternalLink } from "react-icons/fi";
// import { fetchCast } from "../../../data/data";

// export default function Api() {
//     const [movies, setMovies] = useState([]);
   
//     useEffect(() => {
//   const loadData = async () => {
//     const result = await fetchCast();
//     if (result && Array.isArray(result.list)) {
//       setMovies(result.list);
//     } else if (result && Array.isArray(result)) {
//       setMovies(result); // sometimes API returns array directly
//     } else {
//       setMovies([]); // fallback
//     }
//   };
//   loadData();
// }, []);


//   return (
//     <div className="w-11/12 mx-auto my-10">
//     <h1 className="text-4xl font-light tracking-widest mb-8 text-white">🎬 FILMS</h1>
//     <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
//       {movies.map((movie, index) => (
//         <div key={index} className="w-full py-8 border rounded-lg flex flex-col justify-between px-6 bg-gray-400 text-white hover:bg-gray-200 hover:text-black">
//             <h2 className="font-semibold text-2xl tracking-wider pb-6 font-mono ">{movie.primaryTitle}</h2>
//           <img
//             src={movie.primaryImage}
//             alt={movie.title}
//             className="w-[500px] h-[300px] object-cover rounded-lg shadow-2xl shadow-black cursor-pointer"
//           />
//             <span className="text-2xs font-serif tracking-widest lg:w-96 w-full h-26 overflow-hidden pt-8">{movie.description}</span>
//             <div className="flex items-center gap-2 py-4 text-2xs">
//             <p><FiExternalLink /></p>
//             </div>
               
//               <div className="text-sm text-gray-300 mb-3 space-y-1">
//                 <p><span className="font-semibold text-white">Release:</span> {movie.releaseDate || movie.startYear}</p>
//               <p><span className="font-semibold text-white">Genres:</span> {movie.interests?.join(", ") || "—"}</p>
//               <p><span className="font-semibold text-white">Runtime:</span> {movie.runtimeMinutes ? `${movie.runtimeMinutes} min` : "—"}</p>
//                <p><span className="font-semibold text-white">Companies:</span> {movie.productionCompanies?.map(c => c.name).join(", ")}</p>
//               </div>
//         </div>
//       ))}
//       </div>
//     </div>
//   );
// }



"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FiExternalLink } from "react-icons/fi";
import { fetchCast } from "../../../data/data";

export default function Api() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const result = await fetchCast();
      if (result && Array.isArray(result.list)) {
        setMovies(result.list);
      } else if (Array.isArray(result)) {
        setMovies(result);
      } else {
        setMovies([]);
      }
    };
    loadData();
  }, []);

  return (
    <div className="w-11/12 mx-auto my-10">
      <h1 className="text-4xl font-light tracking-widest mb-8 text-white text-center">
        🎬 Kevin Bacon’s Movies
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.isArray(movies) && movies.map((movie, index) => (
          <div
            key={index}
            className="bg-gray-900 text-white rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 overflow-hidden"
          >
            <img
              src={movie.primaryImage}
              alt={movie.primaryTitle}
              className="w-full h-72 object-cover"
            />
            <div className="p-5 flex flex-col justify-between h-full">
              <h2 className="text-2xl font-semibold mb-3">{movie.primaryTitle}</h2>

              <div className="text-sm text-gray-300 mb-3 space-y-1">
                <p><span className="font-semibold text-white">Release:</span> {movie.releaseDate}</p>
                <p><span className="font-semibold text-white">Genres:</span> {movie.interests?.join(", ") || "—"}</p>
                <p><span className="font-semibold text-white">Runtime:</span> {movie.runtimeMinutes ? `${movie.runtimeMinutes} min` : "—"}</p>
                <p><span className="font-semibold text-white">Companies:</span> {movie.productionCompanies?.map(c => c.name).join(", ")}</p>
              </div>

              <div className="flex justify-between items-center mt-auto">
                <span className="text-gray-400 text-sm">{movie.metascore ? `⭐ ${movie.metascore}/100` : "No Score"}</span>
                <Link
                  href={movie.url}
                  target="_blank"
                  className="text-blue-400 hover:text-blue-200 flex items-center gap-1"
                >
                  IMDb <FiExternalLink />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
