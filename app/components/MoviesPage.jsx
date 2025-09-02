import React from 'react'
import Movierow from './Movierow'
function MoviesPage({movies}) {
  return (
    <div className='bg-black min-h-screen'>
      <main className='p-8'>
        {movies.map((movie)=><Movierow
          key={Math.random()} title={movie.title}
           movies={movie.movies}
        />)}
      </main>
    </div>
  )
}

export default MoviesPage
