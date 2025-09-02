import React from 'react'
import MoviesPage from './MoviesPage';
const fetchmovie=async(query)=>{
    const api=await fetch(`https://itunes.apple.com/search?term=${query}&media=movie`);
   // https://itunes.apple.com/lookup?id=${slug}
   const data=await api.json();
   console.log(data)
   return data.results;
   
} 


async function Movies() {
   const actionmovie=await fetchmovie("marvel")
   const dcnmovie=await fetchmovie("dc")
   const modernmovie=await fetchmovie("2025")
   const dramamovie=await fetchmovie("drama")
   const horor=await fetchmovie("horror")
   const comedymovies=await fetchmovie("comedy")
     
   const movies=[
    {title:"Action Thriller",movies:actionmovie},
    {title:"DC Movies",movies:dcnmovie},
    {title:"Modern Movies",movies:modernmovie},
    {title:"Drama Movies",movies:dramamovie},
    {title:"Horror",movies:horor},
    {title:"Comedy Hits",movies:comedymovies}
   ]

  return (
    <div>
     <header>
       
     </header>
     <MoviesPage movies={movies}/>
    </div>
  )
}

export default Movies
