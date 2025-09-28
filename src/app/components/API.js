"use client";
import React, { useEffect, useState } from "react";
import { fetchCast } from "../../../data/data";
import Link from "next/link";
import { FiExternalLink } from "react-icons/fi";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export default function Api() {
    const [movies, setMovies] = useState([]);
   
    useEffect(() => {
        const loadData = async () => {
        const result = await fetchCast();
            setMovies(result.list);
        };
        loadData();
    }, []);

  return (
    <div className="w-11/12 mx-auto my-10">
    <h1 className="text-4xl font-light tracking-widest mb-8 text-white">🎬 FILMS</h1>
    <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
      {movies.map((movie, index) => (
        <div key={index} className="w-full py-8 border rounded-lg flex flex-col justify-between px-6 bg-gray-400 text-white hover:bg-gray-200 hover:text-black">
            <h2 className="font-semibold text-2xl tracking-wider pb-6 font-mono ">{movie.title}</h2>
          <img
            src={movie.image}
            alt={movie.title}
            className="w-[500px] h-[300px] object-cover rounded-lg shadow-2xl shadow-black cursor-pointer"
          />
            <span className="text-2xs font-serif tracking-widest lg:w-96 w-full h-26 overflow-hidden pt-8">{movie.description}</span>
            <div className="flex items-center gap-2 py-4 text-2xs">
            <p><FiExternalLink /></p>
            <Link className="" href={movie.link} target="_blank">{movie.link}</Link>
            </div>
            <div className="flex gap-6">
                <span className="text-base">{movie.releasePeriod}</span>
                <span className="text-base">{movie.timeline}</span>
            </div>               
        </div>
      ))}
      </div>
    </div>
  );
}
