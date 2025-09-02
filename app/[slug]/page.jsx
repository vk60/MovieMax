"use client"
import React, { useState,useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
function page({params}) {
    const {slug}=useParams(params)
    const [movie,setmovie]=useState(null);
    const router=useRouter()
    useEffect(()=>{
       const fetchmoviedetails=async()=>{
        const api=await fetch(`https://itunes.apple.com/lookup?id=${slug}`)
        const data=await api.json();
        console.log(data)
        setmovie(data.results[0])
       }
       fetchmoviedetails();
    },[slug])
    if(!movie){
        return(
            <>
              <div className="loader-container">
                <div className="spinner">

                </div>
              </div>
            </>
        )
    }
    const pixel=movie.artworkUrl100.replace("100x100","500x500");
  return (
    <div className='movie-detail-page'>
         <div className="movie-detail-container">
            <video src={movie.previewUrl} controls autoPlay className='movie-video border-1 border-blue-700'
            
            ></video>
           <div className="movie-info">
           <h1>{movie.trackName}</h1>
            <p>
                <strong>Genere:</strong>{movie.primaryGenreName} 
            </p>
            <p>
                <strong>Relase Date :{movie.releaseDate}</strong>
            </p>
            <p><strong>Rating:</strong>{movie.contentAdvisoryRating}</p>
            <p><strong>Description</strong>{movie.longDescription}</p>
           </div>
           <button className='back-button' onClick={()=>{router.push('/')}}>Go To Home</button>
         </div>

    </div>
  )
}

export default page
