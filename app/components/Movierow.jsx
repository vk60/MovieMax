import React from 'react'
import Moviecard from './Moviecard'
function Movierow({title,movies}) {
  return (
    <div className='movie-row mb-10'>
      <h2>{title}</h2>
      <div className='flex gap-4 overflow-x-auto scrollbar-hide px-2 sm:px-4'>
      {movies.map(movie=><Moviecard key={movie.trackId} movie={movie}/>)}
      </div>
      
    </div>
  )
}

export default Movierow;
