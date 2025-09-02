"use client"
import React from 'react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
function Moviecard({movie}) {
    const [ishovering,sethovering]=useState(false)
    const pixel=movie.artworkUrl100.replace("100x100","500x500")
    const router=useRouter();
  return (
    <div className='movie-card'
     onMouseOver={()=>{sethovering(true)}}
     onMouseLeave={()=>{sethovering(false)}}
      onClick={()=>router.push(`/${movie.trackId}`)}
     >
        {ishovering && movie.previewUrl?(
         <video src={movie.previewUrl} autoPlay loop muted clas></video>
        ):( <img className="movie-image " src={pixel} alt={movie.track}/>)}
        
       <div className="details">
        <h1 className='text-3xl'>{movie.trackName}</h1>
        <p>{movie.primaryGenreName}</p>
       </div>
    </div>
  )
}

export default Moviecard
